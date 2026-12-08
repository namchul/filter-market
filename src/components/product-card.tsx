"use client";

import Link from "next/link";
import { useApp } from "@/components/app-provider";
import { HeartIcon, StarIcon } from "@/components/icons";
import { discountRate, formatPrice, replaceLabel } from "@/lib/shop";
import type { Product } from "@/data/products";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { isWished, toggleWish } = useApp();
  const wished = isWished(product.id);
  const rate = discountRate(product);
  const freeShip = product.badges.includes("무료배송");
  const todayShip = product.badges.includes("오늘출발");

  return (
    <article className="relative">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`${product.name} 상세보기`}
        className="absolute inset-0 z-10 rounded-xl"
      />

      <div className="relative overflow-hidden rounded-xl bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading={priority ? "eager" : "lazy"}
          className="thumb"
        />
        {rate > 0 && (
          <span className="absolute left-0 top-0 rounded-br-lg bg-brand px-1.5 py-[3px] text-[11px] font-extrabold text-white">
            {rate}%
          </span>
        )}
        <button
          type="button"
          aria-label={wished ? "찜 해제" : "찜하기"}
          aria-pressed={wished}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWish(product.id);
          }}
          className="absolute right-1.5 top-1.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur active:scale-95"
        >
          <HeartIcon
            width={19}
            height={19}
            filled={wished}
            className={wished ? "heart-pop text-brand" : "text-[#adb5bd]"}
          />
        </button>
        {product.replaceMonths > 0 && (
          <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/55 px-1.5 py-[3px] text-[10px] font-semibold text-white">
            {replaceLabel(product.replaceMonths)}
          </span>
        )}
      </div>

      <div className="pt-2">
        <p className="text-[11px] font-semibold text-sub">{product.brand}</p>
        <h3 className="line-clamp-2 min-h-[35px] text-[13px] font-medium leading-[1.35] text-ink">
          {product.name}
        </h3>
        <p className="mt-1 flex items-baseline gap-1">
          {rate > 0 && <span className="text-[14px] font-extrabold text-brand">{rate}%</span>}
          <span className="text-[14.5px] font-extrabold text-ink">{formatPrice(product.price)}원</span>
        </p>
        <p className="mt-[3px] flex items-center gap-1 text-[11px] text-sub">
          <StarIcon width={11} height={11} className="text-[#ffb400]" />
          <span className="font-semibold text-[#4e5968]">{product.rating.toFixed(1)}</span>
          <span>({formatPrice(product.reviewCount)})</span>
        </p>
        <p className="mt-1 flex flex-wrap gap-1">
          {freeShip && (
            <span className="rounded bg-[#f2f4f6] px-1.5 py-[3px] text-[10px] font-semibold text-[#4e5968]">
              무료배송
            </span>
          )}
          {todayShip && (
            <span className="rounded bg-brand-soft px-1.5 py-[3px] text-[10px] font-bold text-brand">
              오늘출발
            </span>
          )}
        </p>
      </div>
    </article>
  );
}
