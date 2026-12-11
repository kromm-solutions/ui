import { Share2 } from "lucide-react";
import type { ComponentProps } from "react";

import { Paper } from "@/registry-kromm-ui/bases/base/kromm-ui/paper";
import { Button } from "@/registry/bases/base/ui/button";

type DocumentPaperProps = ComponentProps<typeof Paper>;

export const DocumentPaper = ({
  width = 280,
  height = 260,
  ...props
}: DocumentPaperProps) => {
  const file = {
    name: "README.md",
    shared: true,
    type: "Markdown Source File",
    size: "2.6 KB",
    location: "C:/Users/kromm/Documents",
    modifiedAt: "12/03/2026 02:29 AM",
  };

  return (
    <div className="p-6">
      <Paper
        width={width}
        height={height}
        padding={14}
        paddingTop={-14}
        foldSize={40}
        {...props}
      >
        <div className="flex h-full flex-col">
          <div className="mt-4 flex flex-col gap-2">
            <span className="text-sm font-semibold">{file.name}</span>

            {file.shared && (
              <Button className="w-fit" size="sm">
                <Share2 data-icon="inline-start" />
                Shared
              </Button>
            )}
          </div>

          <table className="mt-4 w-full table-fixed text-xs">
            <thead>
              <tr>
                <th colSpan={2} className="pb-2 text-left font-medium">
                  Details
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <th className="w-1/3 py-1 text-left font-normal text-muted-foreground">
                  Type
                </th>
                <td className="truncate py-1 text-right">{file.type}</td>
              </tr>

              <tr>
                <th className="py-1 text-left font-normal text-muted-foreground">
                  Size
                </th>
                <td className="py-1 text-right">{file.size}</td>
              </tr>

              <tr>
                <th className="py-1 text-left font-normal text-muted-foreground">
                  File Location
                </th>
                <td className="truncate py-1 text-right" title={file.location}>
                  {file.location}
                </td>
              </tr>

              <tr>
                <th className="py-1 text-left font-normal text-muted-foreground">
                  Date Modified
                </th>
                <td className="py-1 text-right">{file.modifiedAt}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Paper>
    </div>
  );
};
