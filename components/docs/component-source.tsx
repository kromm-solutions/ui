import { CodeCollapsibleWrapper } from "@/components/docs/code-collapsible-wrapper";
import { CopyButton } from "@/components/docs/copy-button";
import { getIconForLanguageExtension } from "@/components/layout/icons";
import { formatCode } from "@/lib/format-code";
import { highlightCode } from "@/lib/highlight-code";
import { cn } from "@/lib/utils";
import {
  getDemoSource,
  getRegistrySource,
  readOptionalFromRoot,
} from "@/registry/selectors";

const ComponentCode = ({
  code,
  highlightedCode,
  language,
  title,
  floatingControls = false,
}: {
  code: string;
  highlightedCode: string;
  language: string;
  title: string | undefined;
  floatingControls?: boolean;
}) => (
  <figure data-rehype-pretty-code-figure="" className="[&>pre]:max-h-96">
    {title ? (
      <figcaption
        className={cn(
          "text-code-foreground flex items-center gap-2 [&_svg]:size-4 [&_svg]:opacity-70",
          floatingControls && "sr-only"
        )}
        data-language={language}
        data-rehype-pretty-code-title=""
      >
        {getIconForLanguageExtension(language)}
        {title}
      </figcaption>
    ) : null}
    {!floatingControls && (
      <CopyButton event="copy_primitive_code" value={code} />
    )}
    <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
  </figure>
);

export const ComponentSource = async ({
  name,
  src,
  title,
  base,
  collapsible = true,
  className,
  language,
  floatingControls = false,
}: {
  name?: string;
  src?: string;
  title?: string;
  base?: string;
  collapsible?: boolean;
  className?: string;
  language?: string;
  floatingControls?: boolean;
}) => {
  let code: string | null = null;

  if (name) {
    code = (await getDemoSource(name)) ?? (await getRegistrySource(name, base));
  }

  if (src) {
    code = await readOptionalFromRoot(src);
  }

  if (!code) {
    return null;
  }

  code = await formatCode(code);

  const lang = language ?? title?.split(".").pop() ?? "tsx";
  const highlightedCode = await highlightCode(code, lang);

  if (!collapsible) {
    return (
      <div className={cn("relative", className)}>
        <ComponentCode
          code={code}
          highlightedCode={highlightedCode}
          language={lang}
          title={title}
        />
      </div>
    );
  }

  return (
    <CodeCollapsibleWrapper
      className={className}
      navTriggerClassName={cn(!title && "top-8", floatingControls && "top-2")}
      floatingAction={
        floatingControls ? (
          <CopyButton
            className="static"
            event="copy_primitive_code"
            value={code}
          />
        ) : undefined
      }
    >
      <ComponentCode
        code={code}
        highlightedCode={highlightedCode}
        language={lang}
        title={title}
        floatingControls={floatingControls}
      />
    </CodeCollapsibleWrapper>
  );
};
