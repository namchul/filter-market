"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_PUBLISHER_ID } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * 애드센스 광고 자리.
 * 광고 단위 ID(slotId)가 없으면 "광고" 자리 표시만 보여 준다.
 * 게시자 ID 스크립트는 layout 에서 한 번만 불러온다.
 */
export default function AdSlot({
  slotId,
  label = "광고",
  height = 100,
}: {
  slotId?: string;
  label?: string;
  height?: number;
}) {
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!slotId || pushed.current || !ref.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // 광고 스크립트가 아직 없으면 무시
    }
  }, [slotId]);

  if (!slotId) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#dfe3e8] bg-[#fafbfc] text-[11px] text-[#aab1ba]"
        style={{ height }}
        aria-hidden
      >
        <span className="font-semibold text-[#9aa1ab]">AD</span>
        <span>광고 영역 · {label}</span>
      </div>
    );
  }

  return (
    <ins
      ref={ref}
      className="adsbygoogle block w-full"
      style={{ display: "block" }}
      data-ad-client={ADSENSE_PUBLISHER_ID}
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
