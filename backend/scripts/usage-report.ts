/* eslint-disable no-console */
/**
 * Read-only usage report: what people do after they sign up.
 *
 * The app ships no analytics SDK, so this answers the questions the database
 * already can — signups, phone vs web, how many people each account adds,
 * whether reminders get acted on, who shares lists — as aggregate counts only.
 * It never prints a name, email, phone number or id, and it never writes.
 *
 *   MONGODB_URI='mongodb+srv://…' npx tsx scripts/usage-report.ts
 *
 * "Last active" is read from the newest refresh token per account: every app
 * open that refreshes the session rotates that token (src/lib/auth-tokens.ts),
 * so its createdAt is a good proxy for the last time someone used the app.
 */
import mongoose from 'mongoose';

import { Event, Invite, Note, Person, RefreshToken, Reminder, SharedList, User } from '../src/models';

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();
const since = (days: number) => new Date(now - days * DAY);

const pct = (n: number, of: number) => (of === 0 ? '  -' : `${Math.round((n / of) * 100)}%`.padStart(4));
const row = (label: string, value: number | string, of?: number) =>
  console.log(
    `  ${label.padEnd(46)} ${String(value).padStart(6)}${of !== undefined ? `  ${pct(Number(value), of)}` : ''}`,
  );
const heading = (title: string) => console.log(`\n${title}\n${'─'.repeat(title.length)}`);

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

async function main(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Set MONGODB_URI (the backend\'s production database) and run again.');
    process.exit(1);
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });

  const users = await User.countDocuments();
  console.log(`Circle the date — usage report, ${new Date().toISOString().slice(0, 10)}`);
  console.log(`${users} accounts in total. Percentages are of all accounts unless noted.`);

  /* ------------------------------- signups ------------------------------- */
  heading('Signups');
  row('Last 7 days', await User.countDocuments({ createdAt: { $gte: since(7) } }));
  row('Last 30 days', await User.countDocuments({ createdAt: { $gte: since(30) } }));
  row('Since the App Store launch (27 Aug 2026)', await User.countDocuments({ createdAt: { $gte: new Date('2026-08-27') } }));
  const weekly = await User.aggregate<{ _id: string; n: number }>([
    { $match: { createdAt: { $gte: since(56) } } },
    { $group: { _id: { $dateToString: { format: '%G-W%V', date: '$createdAt' } }, n: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  console.log('  Per week (last 8):', weekly.map((w) => `${w._id}: ${w.n}`).join(' · ') || 'none');

  heading('How they signed up');
  row('Google', await User.countDocuments({ googleId: { $exists: true, $ne: null } }), users);
  row('Apple', await User.countDocuments({ appleId: { $exists: true, $ne: null } }), users);
  row('Email and password', await User.countDocuments({ googleId: { $in: [null, undefined] }, appleId: { $in: [null, undefined] } }), users);

  /* ---------------------------- phone vs web ----------------------------- */
  heading('Phone app vs web');
  const withPush = await User.countDocuments({ 'pushTokens.0': { $exists: true } });
  row('Have the phone app with notifications on', withPush, users);
  row('No push token (web only, or notifications off)', users - withPush, users);

  /* ----------------------------- activation ------------------------------ */
  heading('Did they set it up? (people added per account)');
  const perOwner = await Person.aggregate<{ _id: unknown; n: number }>([
    { $group: { _id: '$owner', n: { $sum: 1 } } },
  ]);
  const counts = perOwner.map((p) => p.n);
  row('Added nobody yet', users - perOwner.length, users);
  row('Added 1 or more people', perOwner.length, users);
  row('Added 5 or more', counts.filter((n) => n >= 5).length, users);
  row('Added 20 or more', counts.filter((n) => n >= 20).length, users);
  row('Median people per active account', median(counts));
  row('Imported from Google Contacts', await User.countDocuments({ googleImport: { $exists: true, $ne: null } }), users);
  row('People that are pets', await Person.countDocuments({ type: 'pet' }));
  row('Gift / personal notes written', await Note.countDocuments());

  /* ------------------------------- activity ------------------------------ */
  heading('Last active (from session refreshes)');
  const lastSeen = await RefreshToken.aggregate<{ _id: unknown; last: Date }>([
    { $group: { _id: '$user', last: { $max: '$createdAt' } } },
  ]);
  const activeIn = (days: number) => lastSeen.filter((u) => u.last.getTime() >= now - days * DAY).length;
  row('Active in the last day', activeIn(1), users);
  row('Active in the last 7 days', activeIn(7), users);
  row('Active in the last 30 days', activeIn(30), users);
  row('Not seen in 30+ days (or never refreshed)', users - activeIn(30), users);

  /* ------------------------------- reminders ----------------------------- */
  heading('Reminders (last 90 days)');
  const recent = { scheduledFor: { $gte: since(90), $lte: new Date() } };
  const byStatus = await Reminder.aggregate<{ _id: string; n: number }>([
    { $match: recent },
    { $group: { _id: '$status', n: { $sum: 1 } } },
  ]);
  const total = byStatus.reduce((s, r) => s + r.n, 0);
  const status = (k: string) => byStatus.find((r) => r._id === k)?.n ?? 0;
  row('Reminders due', total);
  row('Marked done (they acted on it)', status('done'), total);
  row('Snoozed', status('snoozed'), total);
  row('Delivered, no action taken', status('sent'), total);
  row('Still pending', status('pending'), total);
  const byChannel = await Reminder.aggregate<{ _id: string; n: number }>([
    { $match: { ...recent, sentAt: { $exists: true } } },
    { $unwind: '$channels' },
    { $group: { _id: '$channels', n: { $sum: 1 } } },
    { $sort: { n: -1 } },
  ]);
  console.log('  Delivered by channel:', byChannel.map((c) => `${c._id} ${c.n}`).join(' · ') || 'none');
  row('Events tracked (birthdays, anniversaries, …)', await Event.countDocuments());

  /* --------------------------- sharing & extras -------------------------- */
  heading('Sharing and extra features');
  row('Shared family lists', await SharedList.countDocuments());
  const invites = await Invite.countDocuments();
  row('Invites sent', invites);
  row('Invites accepted', await Invite.countDocuments({ status: 'accepted' }), invites);
  row('Calendar sync turned on', await User.countDocuments({ 'calendarSync.enabled': true }), users);
  row('People with auto birthday email on', await Person.countDocuments({ 'autoBirthdayEmail.enabled': true }));
  row('People with auto birthday SMS/WhatsApp on', await Person.countDocuments({ 'autoBirthdaySms.enabled': true }));

  console.log(
    '\nNot in the database: installs, screen views, taps, crashes and uninstalls.' +
      '\nThose are in App Store Connect → Analytics and Google Play Console → Statistics.',
  );
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
