"use client";

interface OptionTileProps {
  label: string;
  helper?: string;
  selected: boolean;
  onSelect: () => void;
}

export function OptionTile({ label, helper, selected, onSelect }: OptionTileProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      data-selected={selected}
      className="option-tile flex w-full items-center justify-between gap-3 rounded-tile border border-brown-muted bg-brown-card px-4 py-4 text-left"
    >
      <div>
        <div className="text-[15px] font-medium text-cream">{label}</div>
        {helper && <div className="mt-0.5 text-sm text-assessMuted">{helper}</div>}
      </div>
      <div
        className={`h-5 w-5 shrink-0 rounded-full border-2 ${
          selected
            ? "border-orange bg-orange"
            : "border-assessMuted-dark bg-transparent"
        }`}
      >
        {selected && (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-cream" />
          </div>
        )}
      </div>
    </button>
  );
}
