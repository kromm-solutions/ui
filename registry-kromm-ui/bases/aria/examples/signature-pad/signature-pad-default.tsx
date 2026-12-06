"use client";

import { Eraser, Save, Undo2 } from "lucide-react";

import {
  SignaturePad,
  SignaturePadAction,
  SignaturePadActions,
  SignaturePadCanvas,
  SignaturePadClear,
  SignaturePadSave,
  SignaturePadUndo,
} from "@/registry-kromm-ui/bases/aria/kromm-ui/signature-pad";
import { Separator } from "@/registry/bases/aria/ui/separator";

export const SignaturePadDefault = () => (
  <SignaturePad
    onSave={(url) => console.log(url)}
    className="@container relative"
  >
    <SignaturePadCanvas className="h-48" />
    <SignaturePadActions className="absolute bottom-0 w-full">
      <SignaturePadAction>
        <div className="flex h-4 min-w-0 items-center gap-1 sm:gap-2 @max-[18rem]:h-9">
          <SignaturePadUndo className="@max-[18rem]:size-9 @max-[18rem]:p-0">
            <Undo2 data-icon="inline-start" />
            <span className="@max-[18rem]:sr-only">Undo</span>
          </SignaturePadUndo>
          <Separator
            orientation="vertical"
            className="@max-[18rem]:h-4 @max-[18rem]:self-center"
          />
          <SignaturePadClear className="@max-[18rem]:size-9 @max-[18rem]:p-0">
            <Eraser data-icon="inline-start" />
            <span className="@max-[18rem]:sr-only">Clear</span>
          </SignaturePadClear>
        </div>
        <SignaturePadSave className="@max-[18rem]:size-9 @max-[18rem]:p-0">
          <Save data-icon="inline-start" />
          <span className="@max-[18rem]:sr-only">Save</span>
        </SignaturePadSave>
      </SignaturePadAction>
    </SignaturePadActions>
  </SignaturePad>
);
