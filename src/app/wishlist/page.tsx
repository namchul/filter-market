"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useApp } from "@/components/app-provider";
import ProductCard from "@/components/product-card";
import { PRODUCTS } from "@/data/products";
import { HeartIcon } from "@/components/icons";

export default function WishlistPage() {
  const { wishlist, ready } = useApp();

  const items = useMemo(
    () => wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean),
    [wishlist],
  );

  return (
    <div className="px-4 pt-4">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-1.5 text-[17px] font-extrabold tracking-tight text-ink">
          찜한 상품
          <span className="text-brand">{items.length}</span>
        </h1>
      </div>
      <p className="mt-1 text-[12px] text-sub">
        교체할 때가 되면 찜해 둔 상품을 바로 찾을 수 있어요. (이 기기에만 저장)
      </p>

      {!ready ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-xl bg-surface" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-14 flex flex-col items-center gap-2.5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
            <HeartIcon width={26} height={26} />
          </span>
          <p className="text-[14px] font-bold text-ink">찜한 상품이 없어요</p>
          <p className="text-[12px] leading-relaxed text-sub">
            상품 카드의 ❤️ 를 눌러 두면
            <br />
            여기에서 한 번에 비교할 수 있어요.
          </p>
          <Link
            href="/"
            className="mt-2 flex h-10 items-center justify-center rounded-lg bg-brand px-5 text-[12.5px] font-bold text-white"
          >
            필터 둘러보기
          </Link>
        </div>
      ) : (
        <div className="mb-8 mt-4 grid grid-cols-2 gap-x-3 gap-y-6">
          {items.map(
            (p) => p && <ProductCard key={p.id} product={p} />,
          )}
        </div>
      )}
    </div>
  );
}
