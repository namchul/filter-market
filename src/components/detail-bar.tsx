"use client";

import { useApp } from "@/components/app-provider";
import { HeartIcon } from "@/components/icons";
import { formatPrice } from "@/lib/shop";

export default function DetailBar({
  productId,
  name,
  price,
  url,
}: {
  productId: string;
  name: string;
  price: number;
  url: string;
}) {
  const { isWished, toggleWish } = useApp();
  const wished = isWished(productId);

  return (
    <div className="fixed-in-frame bottom-0 z-30 border-t border-line bg-white px-3 pt-2.5 safe-bottom">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={wished ? "찜 해제" : "찜하기"}
          aria-pressed={wished}
          onClick={() => toggleWish(productId)}
          className={`flex h-11 w-12 shrink-0 flex-col items-center justify-center rounded-xl border ${
            wished ? "border-brand bg-brand-soft text-brand" : "border-line text-[#8b95a1]"
          }`}
        >
          <HeartIcon width={21} height={21} filled={wished} />
          <span className="mt-[1px] text-[9px] font-semibold">{wished ? "찜함" : "찜"}</span>
        </button>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`${name} 쿠팡 최저가 검색 (새 창)`}
          className="flex h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-brand text-[14.5px] font-extrabold text-white active:bg-brand-dark"
        >
          최저가 구매하기
          <span aria-hidden>→</span>
        </a>
      </div>
      <p className="pb-1 pt-1.5 text-center text-[10px] text-[#aab1ba]">
        표시가 {formatPrice(price)}원 · 실제 결제가는 쿠팡에서 확인하세요
      </p>
    </div>
  );
}
