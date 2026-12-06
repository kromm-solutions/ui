import { DocsNavLink } from "@/components/docs/docs-nav-link";
import { PageTransition } from "@/components/layout/page-transition";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import { getCatalog } from "@/lib/catalog";

const ComponentsPage = () => {
  const components = getCatalog();
  return (
    <PageTransition>
      <div className="flex flex-col gap-6 p-6 max-w-7xl mx-auto">
        <header className="flex flex-col gap-2">
          <span className="text-sm font-medium text-muted-foreground">
            Components
          </span>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold">Component Patterns</h1>
            <Badge variant="outline">{components.length}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Browse live examples and source code for KROMM UI components.
          </p>
          <DocsNavLink
            href={ROUTES.DOCS_COMPONENTS}
            size="sm"
            className="w-fit"
            transitionTypes={["nav-forward"]}
          >
            Browse component documentation
          </DocsNavLink>
        </header>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {components.map((c) => (
            <Card
              key={`${c.base}/${c.title}`}
              className="h-full overflow-hidden"
            >
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base">{c.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between p-4 pt-0">
                <Badge variant="secondary">{c.base}</Badge>
                <DocsNavLink
                  href={`${ROUTES.COMPONENTS}/${c.base}/${c.title}`}
                  size="sm"
                  transitionTypes={["nav-forward"]}
                >
                  {c.patterns.length} pattern
                  {c.patterns.length === 1 ? "" : "s"}
                </DocsNavLink>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default ComponentsPage;
