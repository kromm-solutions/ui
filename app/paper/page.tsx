import { Paper } from "@/registry-kromm-ui/bases/base/kromm-ui/paper";
export default function PaperPreviewPage() {
  return (
    <main className="min-h-screen bg-background p-8 text-foreground">
      <h1 className="mb-2 text-2xl font-semibold">Paper</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Vista previa del componente Paper · 220 × 280
      </p>
      <div className="flex justify-center">
        <Paper>
          <h2 className="text-lg font-semibold">Documento</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Contenido de ejemplo
          </p>
        </Paper>
      </div>
    </main>
  );
}
