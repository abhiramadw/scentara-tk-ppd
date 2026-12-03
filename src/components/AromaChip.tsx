import { AROMA_CHIP_STYLES, type AromaCategory } from "@/data/scentara";

interface AromaChipProps {
  category: AromaCategory;
  size?: "sm" | "md";
}

export function AromaChip({ category, size = "sm" }: AromaChipProps) {
  const { bg, fg } = AROMA_CHIP_STYLES[category];
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold leading-none ${
        size === "sm" ? "px-3 py-1 text-[11px]" : "px-3.5 py-1.5 text-[12px]"
      }`}
      style={{ backgroundColor: bg, color: fg }}
    >
      {category}
    </span>
  );
}
