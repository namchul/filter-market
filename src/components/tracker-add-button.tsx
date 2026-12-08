"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";
import { CheckIcon, PlusIcon } from "@/components/icons";

export default function TrackerAddButton({
  label,
  emoji,
  months,
}: {
  label: string;
  emoji: string;
  months: number;
}) {
  const { addTracked, tracked, ready } = useApp();
  const [added, setAdded] = useState(false);

  const already = ready && tracked.some((t) => t.label === label);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(timer);
  }, [added]);

  if (months <= 0) return null;

  return (
    <button
      type="button"
      onClick={() => {
        addTracked({ label, emoji, months });
        setAdded(true);
      }}
      className={`flex h-9 shrink-0 items-center gap-1 rounded-lg px-3 text-[12px] font-bold transition-colors ${
        added || already
          ? "bg-brand text-white"
          : "border border-brand/40 bg-brand-soft text-brand"
      }`}
    >
      {added || already ? (
        <>
          <CheckIcon width={14} height={14} strokeWidth={2.6} />
          등록됨
        </>
      ) : (
        <>
          <PlusIcon width={14} height={14} strokeWidth={2.4} />
          내 교체주기
        </>
      )}
    </button>
  );
}
