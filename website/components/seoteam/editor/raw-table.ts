import { Node } from "@tiptap/react";

/**
 * Keeps a <table> in a post body exactly as it is.
 *
 * The editor has no table editing, and without this ProseMirror would flatten
 * a table into loose paragraphs the moment a post that has one is opened and
 * saved. This holds the whole table as one block: it shows in the editor and
 * comes back out unchanged, but its cells aren't editable here. (The 30-day
 * plan's comparison tables are written in code and applied by the build.)
 */
export const RawTable = Node.create({
  name: "rawTable",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return { html: { default: "" } };
  },

  parseHTML() {
    return [
      {
        tag: "table",
        priority: 1000,
        getAttrs: (el) => ({ html: (el as HTMLElement).outerHTML }),
      },
    ];
  },

  renderHTML({ node }) {
    const holder = document.createElement("div");
    holder.innerHTML = String(node.attrs.html || "<table></table>");
    return (holder.firstElementChild as HTMLElement | null) ?? document.createElement("table");
  },
});
