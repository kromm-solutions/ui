import { GitGraph } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ChangelogPage } from "@/lib/changelog";
import { getChangelogPages } from "@/lib/changelog";

const dateFormatter = new Intl.DateTimeFormat("es", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const formatDate = (date?: Date | null) =>
  date ? dateFormatter.format(date) : null;

const ChangelogGrid = ({ pages }: { pages: ChangelogPage[] }) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {pages.map((page) => {
      const formattedDate = formatDate(page.date);

      return (
        <Link
          key={page.url}
          href={page.url}
          transitionTypes={["nav-forward"]}
          className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Card className="h-full gap-2 py-3 transition-colors group-hover:bg-muted/50">
            <div className="flex flex-wrap items-center gap-2 px-4 border-b pb-2 justify-between">
              <GitGraph className="size-3.5 text-muted-foreground" />
              {page.data.version && (
                <Badge className="mr-auto">{page.data.version}</Badge>
              )}
              {formattedDate && (
                <time
                  dateTime={page.date?.toISOString()}
                  className="text-xs text-muted-foreground tabular-nums"
                >
                  {formattedDate}
                </time>
              )}
            </div>

            <div className="space-y-0.5 px-4 pt-2">
              <h3 className="text-sm font-medium leading-snug">
                {page.data.title}
              </h3>
              {page.data.description ? (
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {page.data.description}
                </p>
              ) : null}
            </div>

            {page.data.tags?.length ? (
              <div className="mt-auto flex flex-wrap gap-1 px-4 pt-1 pb-2">
                {page.data.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="h-4 px-1.5 text-[10px] font-medium uppercase tracking-wide"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
          </Card>
        </Link>
      );
    })}
  </div>
);

export const ChangelogList = () => {
  const pages = getChangelogPages();

  if (pages.length === 0) {
    return null;
  }

  return <ChangelogGrid pages={pages} />;
};
