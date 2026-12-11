import type { Extensions } from "@tiptap/core";
import Highlight from "@tiptap/extension-highlight";
import Mention from "@tiptap/extension-mention";
import type { MentionOptions } from "@tiptap/extension-mention";
import { TableKit } from "@tiptap/extension-table";
import { TaskItem } from "@tiptap/extension-task-item";
import { TaskList } from "@tiptap/extension-task-list";
import { Placeholder } from "@tiptap/extensions";
import { StarterKit } from "@tiptap/starter-kit";

import type {
  RichTextEditorFeatures,
  RichTextMentionItem,
  RichTextMentionSource,
} from "./types";

export interface CreateRichTextExtensionsOptions extends RichTextEditorFeatures {
  /**
   * Placeholder shown on empty paragraphs. Rendered as
   * `.is-empty:before { content: attr(data-placeholder) }` by CSS.
   */
  placeholder?: string;
  /** Async or sync source for `@` mention suggestions. */
  mentionItems?: RichTextMentionSource;
}

type MentionRenderer = NonNullable<
  MentionOptions<RichTextMentionItem>["suggestion"]["render"]
>;
type MentionRenderProps = Parameters<
  NonNullable<ReturnType<MentionRenderer>["onStart"]>
>[0];

const renderMentionSuggestions: MentionRenderer = () => {
  let menu: HTMLDivElement | undefined;
  let unmount: (() => void) | undefined;
  let selectedIndex = 0;
  let current: MentionRenderProps | undefined;

  const updateSelection = () => {
    for (const [index, option] of [...(menu?.children ?? [])].entries()) {
      option.setAttribute("aria-selected", String(index === selectedIndex));
    }
  };

  const update = (props: MentionRenderProps) => {
    current = props;
    selectedIndex = 0;
    if (!menu) {
      return;
    }

    const options = props.items.map((item) => {
      const option = document.createElement("button");
      option.type = "button";
      option.tabIndex = -1;
      option.setAttribute("role", "option");
      option.className =
        "block w-full rounded-sm px-2 py-1 text-start text-sm hover:bg-accent aria-selected:bg-accent";
      option.textContent = item.label;
      option.addEventListener("pointerdown", (event) => {
        event.preventDefault();
      });
      option.addEventListener("click", () => props.command(item));
      return option;
    });
    menu.replaceChildren(...options);
    menu.hidden = options.length === 0;
    updateSelection();
  };

  return {
    onStart: (props) => {
      menu = document.createElement("div");
      menu.setAttribute("role", "listbox");
      menu.setAttribute("aria-label", "Mention suggestions");
      menu.className =
        "bg-popover text-popover-foreground z-50 min-w-36 rounded-md border p-1 shadow-md";
      update(props);
      unmount = props.mount(menu);
    },
    onUpdate: update,
    onKeyDown: ({ event }) => {
      const count = current?.items.length ?? 0;
      if (!current || count === 0) {
        return false;
      }
      if (event.key === "Enter") {
        const item = current.items[selectedIndex];
        if (item) {
          current.command(item);
        }
        return true;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const direction = event.key === "ArrowDown" ? 1 : -1;
        selectedIndex = (selectedIndex + direction + count) % count;
        updateSelection();
        return true;
      }
      return false;
    },
    onExit: () => {
      unmount?.();
      unmount = undefined;
      menu = undefined;
      current = undefined;
    },
  };
};

/**
 * Builds the Tiptap v3 extension list. StarterKit already provides
 * headings (levels 1-3), lists, marks (bold/italic/underline/strike/code),
 * blockquote, code block, horizontal rule, link, history, dropcursor and
 * gapcursor. Everything else is opt-in via `features`.
 */
export function createRichTextExtensions(
  options: CreateRichTextExtensionsOptions = {}
): Extensions {
  const {
    highlights = true,
    mentionItems,
    mentions = true,
    placeholder,
    tables = true,
    tasks = true,
  } = options;

  const extensions: Extensions = [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      link: { autolink: true, openOnClick: false },
    }),
    Placeholder.configure({
      includeChildren: true,
      placeholder: placeholder ?? "Escribe algo…",
    }),
  ];

  if (highlights) {
    extensions.push(Highlight.configure({ multicolor: true }));
  }

  if (tasks) {
    extensions.push(TaskList, TaskItem.configure({ nested: true }));
  }

  if (tables) {
    extensions.push(
      TableKit.configure({
        table: { lastColumnResizable: true, resizable: true },
      })
    );
  }

  if (mentions) {
    extensions.push(
      Mention.configure({
        HTMLAttributes: { "data-type": "mention" },
        suggestion: {
          items: ({ query }) => mentionItems?.(query) ?? [],
          render: renderMentionSuggestions,
        },
      })
    );
  }

  return extensions;
}
