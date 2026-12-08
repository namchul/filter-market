"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AdSlot from "@/components/ad-slot";
import CategoryChips, { type ChipValue } from "@/components/category-chips";
import ProductCard from "@/components/product-card";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/products";
import { useApp } from "@/components/app-provider";
import { searchProducts } from "@/lib/shop";
import { ChevronLeftIcon } from "@/components/icons";

export default function CategoryPage() {
  const { query } = useApp();
  const [chip, setChip] = useState<ChipValue>("all");
  const [picked, setPicked] = useState<CategoryId | null>(null);

  const list = useMemo(() => {
    const base = chip === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === chip);
    return searchProducts(query, base);
  }, [chip, query]);

  const counts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const p of PRODUCTS) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, []);

  return (
    <div>
      <CategoryChips
        value={chip}
        onChange={(v) => {
          setChip(v);
          setPicked(v === "all" ? null : v);
        }}
      />

      <div className="px-4 pt-4">
        <h1 className="text-[17px] font-extrabold tracking-tight text-ink">카테고리</h1>
        <p className="mt-1 text-[12px] text-sub">우리 집에서 쓰는 필터 종류를 골라 보세요.</p>

        {!picked && !query && (
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setChip(c.id);
                  setPicked(c.id);
                }}
                className="flex flex-col items-start gap-1 rounded-xl border border-line bg-white p-3 text-left active:bg-surface"
              >
                <span className="text-[22px]" aria-hidden>
                  {c.emoji}
                </span>
                <span className="text-[13px] font-bold text-ink">{c.label}</span>
                <span className="line-clamp-2 text-[11px] leading-snug text-sub">{c.blurb}</span>
                <span className="mt-0.5 text-[10.5px] font-semibold text-brand">
                  {counts.get(c.id) ?? 0}개 상품
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-4">
          <AdSlot label="카테고리" height={90} />
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-[15px] font-extrabold text-ink">
            {query ? `"${query}" 검색 결과` : picked ? CATEGORIES.find((c) => c.id === picked)?.label : "전체 상품"}
          </h2>
          <span className="text-[11px] text-sub">{list.length}개</span>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-2 pb-10 text-center">
            <span className="text-3xl">🔍</span>
            <p className="text-[13.5px] font-semibold text-ink">해당 카테고리에 상품이 없어요</p>
            <Link href="/" className="mt-1 flex items-center gap-0.5 text-[12px] font-semibold text-brand">
              <ChevronLeftIcon width={14} height={14} />
              홈에서 전체 보기
            </Link>
          </div>
        ) : (
          <div className="mb-6 mt-3 grid grid-cols-2 gap-x-3 gap-y-6">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
