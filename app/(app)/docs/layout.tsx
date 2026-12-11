import DocsLayout from "@/components/docs/docs-layout";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsLayout sidebar={<DocsSidebar tree={source.pageTree} />}>
      {children}
    </DocsLayout>
  );
}
