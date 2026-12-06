"use client";

import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import * as React from "react";

import type {
  RichTextMentionItem,
  RichTextValue,
} from "@/registry-kromm-ui/bases/base/kromm-ui/rich-text-editor";
import {
  RichTextEditor,
  RichTextEditorContent,
  RichTextEditorToolbar,
  RichTextEditorToolbarButton,
  RichTextEditorToolbarGroup,
  RichTextEditorToolbarSeparator,
  useRichTextEditor,
  useRichTextEditorState,
} from "@/registry-kromm-ui/bases/base/kromm-ui/rich-text-editor";

const initialDocument: NonNullable<RichTextValue> = {
  content: [
    {
      attrs: {
        level: 1,
      },
      content: [
        {
          text: "Escalation Playbook",
          type: "text",
        },
      ],
      type: "heading",
    },
    {
      content: [
        {
          text: "How support hands a problem to engineering. Owned by ",
          type: "text",
        },
        {
          attrs: {
            id: "usr_daniel",
            label: "Daniel Okafor",
          },
          type: "mention",
        },
        {
          text: ".",
          type: "text",
        },
      ],
      type: "paragraph",
    },
    {
      attrs: {
        level: 2,
      },
      content: [
        {
          text: "When to Escalate",
          type: "text",
        },
      ],
      type: "heading",
    },
    {
      content: [
        {
          attrs: {
            checked: true,
          },
          content: [
            {
              content: [
                {
                  text: "Tag the ticket with its tier",
                  type: "text",
                },
              ],
              type: "paragraph",
            },
          ],
          type: "taskItem",
        },
        {
          attrs: {
            checked: false,
          },
          content: [
            {
              content: [
                {
                  text: "Paste the search diagnostics",
                  type: "text",
                },
              ],
              type: "paragraph",
            },
          ],
          type: "taskItem",
        },
      ],
      type: "taskList",
    },
    {
      type: "horizontalRule",
    },
  ],
  type: "doc",
};

const mentionSource = (query: string): RichTextMentionItem[] => {
  const people: RichTextMentionItem[] = [
    { id: "usr_daniel", label: "Daniel Okafor" },
    { id: "usr_lena", label: "Lena Hoffmann" },
    { id: "usr_maya", label: "Maya Chen" },
    { id: "usr_arjun", label: "Arjun Mehta" },
  ];
  const q = query.toLowerCase();
  return people.filter((person) => person.label.toLowerCase().includes(q));
};

const blockStyles = [
  { label: "Text", value: "paragraph" },
  { label: "Heading 1", value: "heading1" },
  { label: "Heading 2", value: "heading2" },
  { label: "Heading 3", value: "heading3" },
  { label: "Quote", value: "blockquote" },
  { label: "Code block", value: "codeBlock" },
] as const;

const BlockStyleSelect = () => {
  const { editor, disabled, readOnly } = useRichTextEditor();
  const state = useRichTextEditorState(editor);
  const value =
    blockStyles.find(
      (style) => style.value !== "paragraph" && state[style.value]
    )?.value ?? "paragraph";

  const applyStyle = (next: string | null) => {
    if (!editor || next === value || next === null) {
      return;
    }

    const chain = editor.chain().focus().clearNodes();
    switch (next) {
      case "heading1": {
        chain.setHeading({ level: 1 }).run();
        break;
      }
      case "heading2": {
        chain.setHeading({ level: 2 }).run();
        break;
      }
      case "heading3": {
        chain.setHeading({ level: 3 }).run();
        break;
      }
      case "blockquote": {
        chain.setBlockquote().run();
        break;
      }
      case "codeBlock": {
        chain.setCodeBlock().run();
        break;
      }
      case "paragraph": {
        chain.setParagraph().run();
        break;
      }
      default: {
        break;
      }
    }
  };

  return (
    <Select.Root
      items={blockStyles}
      value={value}
      onValueChange={applyStyle}
      disabled={!editor || disabled || readOnly}
    >
      <Select.Trigger
        aria-label="Block style"
        className="border-input bg-background focus-visible:ring-ring/30 flex h-8 min-w-28 items-center justify-between gap-2 rounded-md border px-2 text-sm outline-none focus-visible:ring-2"
      >
        <Select.Value />
        <Select.Icon>
          <ChevronDown aria-hidden="true" className="size-4 opacity-60" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          alignItemWithTrigger={false}
          sideOffset={4}
          className="z-50"
        >
          <Select.Popup className="bg-popover text-popover-foreground z-50 min-w-36 rounded-md border p-1 shadow-md">
            <Select.List>
              {blockStyles.map((style) => (
                <Select.Item
                  key={style.value}
                  value={style.value}
                  className="cursor-default rounded-sm px-2 py-1.5 text-sm outline-none data-highlighted:bg-accent data-selected:font-medium"
                >
                  <Select.ItemText>{style.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
};

const HighlightControls = () => {
  const { editor } = useRichTextEditor();
  if (!editor) {
    return null;
  }
  return (
    <RichTextEditorToolbarGroup>
      {(["yellow", "green", "blue", "pink", "violet"] as const).map((color) => (
        <button
          aria-label={`Highlight ${color}`}
          className="size-6 rounded-full border"
          key={color}
          onClick={() =>
            editor.chain().focus().toggleHighlight({ color }).run()
          }
          style={{ background: `var(--highlight-${color}, ${color})` }}
          type="button"
        />
      ))}
      <RichTextEditorToolbarButton
        aria-label="Remove highlight"
        command="unsetHighlights"
      />
    </RichTextEditorToolbarGroup>
  );
};

export const RichTextEditorFull = () => {
  const [doc, setDoc] = React.useState<RichTextValue>(initialDocument);
  return (
    <div className="w-full max-w-2xl space-y-3">
      <RichTextEditor
        ariaLabel="Playbook page"
        mentionItems={mentionSource}
        onValueChange={setDoc}
        value={doc}
      >
        <RichTextEditorToolbar>
          <BlockStyleSelect />
          <RichTextEditorToolbarSeparator />
          <RichTextEditorToolbarGroup>
            <RichTextEditorToolbarButton aria-label="Undo" command="undo" />
            <RichTextEditorToolbarButton aria-label="Redo" command="redo" />
          </RichTextEditorToolbarGroup>
          <RichTextEditorToolbarSeparator />
          <RichTextEditorToolbarGroup>
            <RichTextEditorToolbarButton aria-label="Bold" command="bold" />
            <RichTextEditorToolbarButton aria-label="Italic" command="italic" />
          </RichTextEditorToolbarGroup>
          <RichTextEditorToolbarSeparator />
          <HighlightControls />
        </RichTextEditorToolbar>
        <RichTextEditorContent />
      </RichTextEditor>
      <p className="text-muted-foreground text-xs">
        Controlled: {doc ? JSON.stringify(doc).length : 0} bytes of JSON.
      </p>
    </div>
  );
};
