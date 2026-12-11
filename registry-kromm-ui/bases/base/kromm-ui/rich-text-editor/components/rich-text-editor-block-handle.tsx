"use client";

import { cn } from "cn";
import { GripVertical, Plus } from "lucide-react";
import * as React from "react";

import { useRichTextEditor } from "../rich-text-editor-context";

type RichTextEditorBlockHandleProps = React.ComponentProps<"div">;

/**
 * Per-block handle floating at the start of the hovered block: a "+"
 * button inserts a paragraph below and the grip sets the selection to
 * that block so drag-and-drop extensions can take over.
 */
export function RichTextEditorBlockHandle({
  className,
  ...props
}: RichTextEditorBlockHandleProps) {
  const { editor, features, readOnly, disabled } = useRichTextEditor();
  const [position, setPosition] = React.useState<{
    left: number;
    nodePos: number;
    top: number;
  } | null>(null);

  React.useEffect(() => {
    if (!editor || !features.blockHandle || readOnly || disabled) {
      return;
    }

    const dom = editor.view.dom;
    const root = dom.closest("[data-slot=rich-text-editor]");

    if (!root) {
      return;
    }

    const handleMouseMove = (event: Event) => {
      if (
        !(event instanceof MouseEvent) ||
        !(event.target instanceof Element)
      ) {
        return;
      }
      if (event.target.closest("[data-slot=rich-text-editor-block-handle]")) {
        return;
      }
      if (!dom.contains(event.target)) {
        setPosition(null);
        return;
      }
      const pos = editor.view.posAtCoords({
        left: event.clientX,
        top: event.clientY,
      });

      if (!pos) {
        setPosition(null);
        return;
      }

      // Resolve the top-level block under the pointer.
      const $pos = editor.state.doc.resolve(pos.pos);
      const nodePos = $pos.depth > 0 ? $pos.before(1) : pos.pos;
      const block = editor.view.nodeDOM(nodePos);
      if (!(block instanceof HTMLElement)) {
        setPosition(null);
        return;
      }

      const rootRect = root.getBoundingClientRect();
      setPosition({
        left: 4,
        nodePos,
        top: block.getBoundingClientRect().top - rootRect.top,
      });
    };

    const handleMouseLeave = () => setPosition(null);

    root.addEventListener("mousemove", handleMouseMove);
    root.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      root.removeEventListener("mousemove", handleMouseMove);
      root.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [disabled, editor, features.blockHandle, readOnly]);

  if (!editor || !features.blockHandle || readOnly || disabled || !position) {
    return null;
  }

  const insertBelow = () => {
    const block = editor.state.doc.nodeAt(position.nodePos);
    if (block) {
      editor
        .chain()
        .focus()
        .insertContentAt(position.nodePos + block.nodeSize, {
          type: "paragraph",
        })
        .run();
    }
  };

  const selectBlock = () => {
    editor.chain().focus().setNodeSelection(position.nodePos).run();
  };

  return (
    <div
      data-slot="rich-text-editor-block-handle"
      className={cn("absolute z-10 flex items-center gap-0.5", className)}
      style={{ left: position.left, top: position.top }}
      {...props}
    >
      <button
        aria-label="Insert block below"
        className="text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex size-6 items-center justify-center rounded-md"
        onClick={insertBelow}
        type="button"
      >
        <Plus className="size-4" />
      </button>
      <button
        aria-label="Select block"
        className="text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex size-6 items-center justify-center rounded-md"
        onClick={selectBlock}
        type="button"
      >
        <GripVertical className="size-4" />
      </button>
    </div>
  );
}
