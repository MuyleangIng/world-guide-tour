export type MapTooltipState = {
  x: number;
  y: number;
  name: string;
  flagEmoji?: string | null;
  available: boolean;
  placeCount?: number;
};

export function MapTooltip({ tooltip }: { tooltip: MapTooltipState | null }) {
  if (!tooltip) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed z-50 max-w-56 rounded-lg bg-white px-4 py-3 text-sm text-black shadow-lg ring-1 ring-black/10"
      style={{
        left: tooltip.x + 14,
        top: tooltip.y + 14
      }}
    >
      <div className="font-semibold">
        {tooltip.flagEmoji ? `${tooltip.flagEmoji} ` : ""}
        {tooltip.name}
      </div>
      <div className="mt-1 text-xs text-neutral-500">
        {tooltip.available ? "Available guide" : "Coming soon"}
        {tooltip.available && typeof tooltip.placeCount === "number"
          ? ` · ${tooltip.placeCount} places`
          : ""}
      </div>
    </div>
  );
}
