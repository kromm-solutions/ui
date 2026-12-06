import DocsLayout from "@/components/docs/docs-layout";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { ROUTES } from "@/constants/routes";
import { getCatalog } from "@/lib/catalog";

export default function Layout({ children }: { children: React.ReactNode }) {
  const catalog = getCatalog();
  const groups = [
    {
      label: "Patterns",
      pages: [{ name: "All patterns", url: ROUTES.COMPONENTS }],
    },
    ...Object.entries({
      aria: "React Aria",
      base: "Base UI",
      radix: "Radix UI",
    }).map(([base, label]) => ({
      label,
      pages: catalog
        .filter((component) => component.base === base)
        .map((component) => ({
          name: component.name,
          url: `${ROUTES.COMPONENTS}/${base}/${component.title}`,
        })),
    })),
  ];
  return (
    <DocsLayout sidebar={<DocsSidebar groups={groups} />}>
      {children}
    </DocsLayout>
  );
}
