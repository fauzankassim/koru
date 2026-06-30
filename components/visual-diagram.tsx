interface ShapeBlock {
  label: string;
  count?: number;       // for dot/square grouping (counting, quantities)
  color: string;        // tailwind bg class, e.g. "bg-blue-400"
}

interface VisualDiagramProps {
  blocks: ShapeBlock[];
  variant?: "dots" | "stacked"; // dots = grid of squares per block, stacked = single colored bar per block
}

export function VisualDiagram({ blocks, variant = "dots" }: VisualDiagramProps) {
  if (variant === "stacked") {
    return (
      <div className="flex flex-col gap-3">
        {blocks.map((block) => (
          <div key={block.label} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground/70">{block.label}</span>
            <div className={`h-10 rounded-lg ${block.color}`} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block) => (
        <div key={block.label} className="flex flex-col gap-2">
          <span className="text-xs font-medium text-foreground/70">{block.label}</span>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: block.count ?? 0 }).map((_, i) => (
              <div key={i} className={`w-6 h-6 rounded-md ${block.color}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}