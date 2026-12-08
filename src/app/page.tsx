"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/app-provider";
import AdSlot from "@/components/ad-slot";
import CategoryChips, { type ChipValue } from "@/components/category-chips";
import ProductCard from "@/components/product-card";
import TrackerHero from "@/components/tracker-hero";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { ADSENSE_SLOT_HOME } from "@/lib/adsense";
import { discountRate, formatPrice, searchProducts } from "@/lib/shop";

export default function HomePage() {
  const { query } = useApp();
  const [chip, setChip] = useState<ChipValue>("all");

  const list = useMemo(() => {
    const base = chip === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === chip);
    return searchProducts(query, base);
  }, [chip, query]);

  /** 리뷰 많은 순 인기 상품 (검색 중에는 숨김) */
  const best = useMemo(
    () => [...PRODUCTS].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 6),
    [],
  );

  const activeCategory = CATEGORIES.find((c) => c.id === chip);

  return (
    <div>
      {!query && (
        <div className="pb-1 pt-3">
          <TrackerHero />
        </div>
      )}

      <CategoryChips value={chip} onChange={setChip} />

      {!query && (
        <section className="pt-4">
          <div className="flex items-end justify-between px-4">
            <h2 className="text-[16px] font-extrabold tracking-tight text-ink">
              이번 주 많이 찾는 필터
            </h2>
            <span className="text-[11px] text-sub">리뷰 많은 순</span>
          </div>
          <div className="no-scrollbar mt-2.5 flex gap-2.5 overflow-x-auto px-4 pb-1">
            {best.map((p, i) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                className="w-[118px] shrink-0 rounded-xl border border-line bg-white p-1.5"
              >
                <div className="relative overflow-hidden rounded-lg bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="thumb" loading="lazy" />
                  <span className="absolute left-0 top-0 flex h-5 w-5 items-center justify-center rounded-br-lg bg-ink text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 min-h-[30px] text-[11.5px] font-medium leading-[1.3] text-ink">
                  {p.name}
                </p>
                <p className="mt-0.5 text-[12px] font-extrabold text-ink">
                  {discountRate(p) > 0 && (
                    <span className="mr-0.5 text-brand">{discountRate(p)}%</span>
                  )}
                  {formatPrice(p.price)}원
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="px-4 pt-5">
        <AdSlot slotId={ADSENSE_SLOT_HOME} label="홈 상단" height={96} />
      </div>

      <section className="px-4 pt-5">
        <div className="flex items-end justify-between">
          <h2 className="text-[16px] font-extrabold tracking-tight text-ink">
            {query ? `"${query}" 검색 결과` : activeCategory ? activeCategory.label : "전체 상품"}
          </h2>
          <span className="text-[11px] text-sub">{list.length}개</span>
        </div>
        {activeCategory && !query && (
          <p className="mt-1 text-[12px] text-sub">{activeCategory.blurb}</p>
        )}

        {list.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-2 pb-10 text-center">
            <span className="text-3xl">🔍</span>
            <p className="text-[13.5px] font-semibold text-ink">찾는 상품이 없어요</p>
            <p className="text-[12px] leading-relaxed text-sub">
              규격명이나 기기 이름으로 다시 검색해 보세요.
              <br />
              예) 다이슨, 퓨리케어, 미에어, A9
            </p>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-6">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-8 border-t border-line bg-surface px-4 py-5">
        <p className="text-[12px] font-bold text-ink">필터마켓이 도와드리는 일</p>
        <ul className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-[#6b7684]">
          <li>· 기기별 호환 규격과 교체 주기를 상품마다 정리했습니다.</li>
          <li>· “교체주기” 탭에서 내 집 필터 D-day를 무료로 관리하세요.</li>
          <li>· 구매는 쿠팡 최저가 검색으로 연결되며, 가격은 실시간으로 달라질 수 있습니다.</li>
        </ul>
      </section>
    </div>
  );
}
