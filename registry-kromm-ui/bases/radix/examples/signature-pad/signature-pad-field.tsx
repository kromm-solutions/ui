"use client";

import { ChevronDown, Eraser, Save, Undo2 } from "lucide-react";
import { Select } from "radix-ui";
import { useState } from "react";

import {
  SignaturePad,
  SignaturePadAction,
  SignaturePadActions,
  SignaturePadCanvas,
  SignaturePadClear,
  SignaturePadSave,
  SignaturePadUndo,
} from "@/registry-kromm-ui/bases/radix/kromm-ui/signature-pad";
import type { SignatureData } from "@/registry-kromm-ui/bases/radix/kromm-ui/signature-pad";
import { Button } from "@/registry/bases/radix/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/bases/radix/ui/field";
import { Input } from "@/registry/bases/radix/ui/input";
import { Separator } from "@/registry/bases/radix/ui/separator";

const agreements = [
  { label: "Non-disclosure agreement", value: "nda" },
  { label: "Employment contract", value: "contract" },
  { label: "Service agreement", value: "services" },
];

export const SignaturePadField = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreement, setAgreement] = useState("nda");
  const [signature, setSignature] = useState<SignatureData | string | null>(
    null
  );
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    email: email.trim() ? "" : "Enter your email address.",
    name: name.trim() ? "" : "Enter your full name.",
    signature: signature ? "" : "Add your signature before submitting.",
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (errors.name || errors.email || errors.signature) {
      return;
    }
    console.log({ agreement, email, name, signature });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <FieldSet>
        <FieldLegend>Sign a document</FieldLegend>
        <FieldDescription>
          Review your details and draw your signature to confirm.
        </FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="signature-name">Full name</FieldLabel>
            <Input
              id="signature-name"
              name="name"
              autoComplete="name"
              placeholder="Ada Lovelace"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={submitted && !!errors.name}
            />
            <FieldError>{submitted && errors.name}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="signature-email">Email</FieldLabel>
            <Input
              id="signature-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ada@lovelace.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={submitted && !!errors.email}
            />
            <FieldError>{submitted && errors.email}</FieldError>
          </Field>
          <Field>
            <FieldLabel
              id="signature-agreement-label"
              htmlFor="signature-agreement"
            >
              Agreement
            </FieldLabel>
            <Select.Root
              name="agreement"
              value={agreement}
              onValueChange={setAgreement}
            >
              <Select.Trigger
                id="signature-agreement"
                aria-labelledby="signature-agreement-label"
                className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/30 flex h-9 w-full items-center justify-between gap-2 rounded-md border px-3 text-sm outline-none focus-visible:ring-2"
              >
                <Select.Value />
                <Select.Icon asChild>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 opacity-60"
                  />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content
                  position="popper"
                  sideOffset={4}
                  className="bg-popover text-popover-foreground z-50 min-w-44 rounded-md border p-1 shadow-md min-w-(--radix-select-trigger-width)"
                >
                  <Select.Viewport>
                    {agreements.map((option) => (
                      <Select.Item
                        key={option.value}
                        value={option.value}
                        className="relative cursor-default rounded-sm px-2 py-1.5 text-sm outline-none data-highlighted:bg-accent data-[state=checked]:font-medium"
                      >
                        <Select.ItemText>{option.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
            <FieldDescription>
              The document this signature applies to.
            </FieldDescription>
          </Field>
          <Field data-invalid={submitted && !!errors.signature}>
            <FieldLabel>Signature</FieldLabel>
            <SignaturePad
              className="@container"
              aria-invalid={submitted && !!errors.signature}
              onValueChange={setSignature}
              onSave={(url) => console.log(url)}
            >
              <SignaturePadCanvas className="h-48" />
              <SignaturePadActions>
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
            <FieldDescription>
              Draw with your mouse or finger, then save.
            </FieldDescription>
            <FieldError>{submitted && errors.signature}</FieldError>
          </Field>
        </FieldGroup>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="submit">Sign document</Button>
        </div>
      </FieldSet>
    </form>
  );
};
