"use client";

import { CATEGORIES, type CategoryId } from "@/data/products";

export type ChipValue = CategoryId | "all";

export const CHIPS: { value: ChipValue; label: string }[] = [
  { value: "all", label: "전체" },
  ...CATEGORIES.map((c) => ({ value: c.id as ChipValue, label: c.label })),
];

export default function CategoryChips({
  value,
  onChange,
}: {
  value: ChipValue;
  onChange: (v: ChipValue) => void;
}) {
  return (
    <div className="sticky top-[104px] z-20 bg-white/95 backdrop-blur">
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 py-2.5">
        {CHIPS.map((chip) => {
          const active = chip.value === value;
          return (
            <button
              key={chip.value}
              type="button"
              onClick={() => onChange(chip.value)}
              aria-pressed={active}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-[7px] text-[12.5px] transition-colors ${
                active
                  ? "border-brand bg-brand font-bold text-white"
                  : "border-line bg-white font-medium text-[#4e5968]"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
