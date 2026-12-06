import { notFound } from "next/navigation";
import type { ComponentType } from "react";

import { ComponentPreview } from "@/components/docs/component-preview";
import { DocsNavLink } from "@/components/docs/docs-nav-link";
import { PageTransition } from "@/components/layout/page-transition";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROUTES } from "@/constants/routes";
import { getComponent, getCatalog } from "@/lib/catalog";

const PatternPreview = async ({
  base,
  patternName,
  component,
}: {
  base: string;
  patternName: string;
  component: string;
}) => {
  const importMap: Record<
    string,
    Record<string, () => Promise<{ default: ComponentType }>>
  > = {
    aria: {
      "rich-text-editor-default": async () => {
        const { RichTextEditorDefault } =
          await import("@/registry-kromm-ui/bases/aria/examples/rich-text-editor/rich-text-editor-default");
        return { default: RichTextEditorDefault };
      },
      "rich-text-editor-full": async () => {
        const { RichTextEditorFull } =
          await import("@/registry-kromm-ui/bases/aria/examples/rich-text-editor/rich-text-editor-full");
        return { default: RichTextEditorFull };
      },
      "signature-pad-default": async () => {
        const { SignaturePadDefault } =
          await import("@/registry-kromm-ui/bases/aria/examples/signature-pad/signature-pad-default");
        return { default: SignaturePadDefault };
      },
      "signature-pad-field": async () => {
        const { SignaturePadField } =
          await import("@/registry-kromm-ui/bases/aria/examples/signature-pad/signature-pad-field");
        return { default: SignaturePadField };
      },
    },
    base: {
      "code-block-collapsible": async () => {
        const { CodeBlockCollapsible } =
          await import("@/registry-kromm-ui/bases/base/examples/code-block/code-block-collapsible");
        return { default: CodeBlockCollapsible };
      },
      "code-block-default": async () => {
        const { CodeBlockDefault } =
          await import("@/registry-kromm-ui/bases/base/examples/code-block/code-block-default");
        return { default: CodeBlockDefault };
      },
      "paper-default": async () => {
        const { PaperDefault } =
          await import("@/registry-kromm-ui/bases/base/examples/paper/paper-default");
        return { default: PaperDefault };
      },
      "rich-text-editor-default": async () => {
        const { RichTextEditorDefault } =
          await import("@/registry-kromm-ui/bases/base/examples/rich-text-editor/rich-text-editor-default");
        return { default: RichTextEditorDefault };
      },
      "rich-text-editor-full": async () => {
        const { RichTextEditorFull } =
          await import("@/registry-kromm-ui/bases/base/examples/rich-text-editor/rich-text-editor-full");
        return { default: RichTextEditorFull };
      },
      "signature-pad-default": async () => {
        const { SignaturePadDefault } =
          await import("@/registry-kromm-ui/bases/base/examples/signature-pad/signature-pad-default");
        return { default: SignaturePadDefault };
      },
      "signature-pad-field": async () => {
        const { SignaturePadField } =
          await import("@/registry-kromm-ui/bases/base/examples/signature-pad/signature-pad-field");
        return { default: SignaturePadField };
      },
    },
    radix: {
      "rich-text-editor-default": async () => {
        const { RichTextEditorDefault } =
          await import("@/registry-kromm-ui/bases/radix/examples/rich-text-editor/rich-text-editor-default");
        return { default: RichTextEditorDefault };
      },
      "rich-text-editor-full": async () => {
        const { RichTextEditorFull } =
          await import("@/registry-kromm-ui/bases/radix/examples/rich-text-editor/rich-text-editor-full");
        return { default: RichTextEditorFull };
      },
      "signature-pad-default": async () => {
        const { SignaturePadDefault } =
          await import("@/registry-kromm-ui/bases/radix/examples/signature-pad/signature-pad-default");
        return { default: SignaturePadDefault };
      },
      "signature-pad-field": async () => {
        const { SignaturePadField } =
          await import("@/registry-kromm-ui/bases/radix/examples/signature-pad/signature-pad-field");
        return { default: SignaturePadField };
      },
    },
  };

  const loader = importMap[base]?.[patternName];
  if (!loader) {
    return (
      <div className="bg-muted p-4 rounded text-center text-sm">
        Preview not available for {base}/{patternName}
      </div>
    );
  }

  const { default: Component } = await loader();
  return (
    <ComponentPreview
      src={`registry-kromm-ui/bases/${base}/examples/${component}/${patternName}.tsx`}
    >
      <Component />
    </ComponentPreview>
  );
};

export const generateStaticParams = () => {
  const catalog = getCatalog();
  return catalog.map((c) => ({ base: c.base, component: c.title }));
};

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ base: string; component: string }>;
}) {
  const { base, component } = await params;
  const comp = getComponent(base, component);
  if (!comp) {
    return notFound();
  }

  return (
    <PageTransition>
      <div className="p-6 space-y-6 max-w-4xl">
        <DocsNavLink
          href={ROUTES.COMPONENTS}
          size="sm"
          transitionTypes={["nav-back"]}
        >
          Components
        </DocsNavLink>
        <header className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold">{comp.name}</h1>
          <Badge variant="outline">{comp.base}</Badge>
        </header>
        <p className="text-sm text-muted-foreground">{comp.description}</p>

        {comp.patterns.length > 1 && (
          <Tabs defaultValue={comp.patterns[0].name}>
            <TabsList className="w-full">
              {comp.patterns.map((p) => (
                <TabsTrigger key={p.name} value={p.name}>
                  {p.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {comp.patterns.map((p) => (
              <TabsContent key={p.name} value={p.name} className="mt-4">
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <PatternPreview
                    base={base}
                    component={component}
                    patternName={p.name}
                  />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}

        {comp.patterns.length === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {comp.patterns[0].description}
            </p>
            <PatternPreview
              base={base}
              component={component}
              patternName={comp.patterns[0].name}
            />
          </div>
        )}
      </div>
    </PageTransition>
  );
}
