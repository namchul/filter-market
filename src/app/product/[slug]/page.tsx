import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/ad-slot";
import DetailBar from "@/components/detail-bar";
import ProductCard from "@/components/product-card";
import TrackerAddButton from "@/components/tracker-add-button";
import { ChevronLeftIcon, ClockIcon, StarIcon, TruckIcon } from "@/components/icons";
import { CATEGORIES, PRODUCTS, getCategory, getProduct, relatedProducts } from "@/data/products";
import { ADSENSE_SLOT_DETAIL } from "@/lib/adsense";
import { discountRate, formatPrice, purchaseUrl, replaceLabel } from "@/lib/shop";
import { SITE_NAME } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "상품을 찾을 수 없습니다" };

  const description = `${product.name} · ${replaceLabel(product.replaceMonths)} · ${product.unit}. ${product.summary}`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} | ${SITE_NAME}`,
      description,
      images: [{ url: product.image, width: 1024, height: 1024, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const rate = discountRate(product);
  const url = purchaseUrl(product);
  const related = relatedProducts(product);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    category: category?.label ?? "",
    description: product.summary,
    image: product.image,
    url: `/product/${product.slug}`,
  };

  return (
    <div className="pb-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 상단 이동 줄 */}
      <div className="flex items-center justify-between px-2 pt-1">
        <Link
          href="/"
          aria-label="목록으로"
          className="flex h-9 w-9 items-center justify-center rounded-full text-ink active:bg-surface"
        >
          <ChevronLeftIcon width={22} height={22} />
        </Link>
        <Link href="/category" className="pr-2 text-[11.5px] font-medium text-sub">
          {category?.emoji} {category?.label}
        </Link>
      </div>

      {/* 대표 이미지 */}
      <div className="relative mt-1 bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
        {rate > 0 && (
          <span className="absolute left-3 top-3 rounded-lg bg-brand px-2 py-1 text-[12px] font-extrabold text-white">
            {rate}% 할인
          </span>
        )}
      </div>

      {/* 기본 정보 */}
      <section className="px-4 pt-4">
        <p className="text-[11.5px] font-semibold text-sub">{product.brand}</p>
        <h1 className="mt-1 text-[19px] font-extrabold leading-[1.32] tracking-tight text-ink">
          {product.name}
        </h1>
        <div className="mt-2 flex items-center gap-2 text-[12px]">
          <span className="flex items-center gap-0.5">
            <StarIcon width={13} height={13} className="text-[#ffb400]" />
            <span className="font-bold text-ink">{product.rating.toFixed(1)}</span>
          </span>
          <span className="text-line">|</span>
          <span className="text-sub">리뷰 {formatPrice(product.reviewCount)}개</span>
          <span className="text-line">|</span>
          <span className="text-sub">{product.unit}</span>
        </div>

        <div className="mt-3 flex items-baseline gap-1.5">
          {rate > 0 && <span className="text-[22px] font-extrabold text-brand">{rate}%</span>}
          <span className="text-[24px] font-extrabold tracking-tight text-ink">
            {formatPrice(product.price)}
            <span className="ml-0.5 text-[16px] font-bold">원</span>
          </span>
          {product.listPrice > product.price && (
            <span className="text-[12.5px] text-[#aab1ba] line-through">
              {formatPrice(product.listPrice)}원
            </span>
          )}
        </div>
        <p className="mt-1 text-[11px] text-sub">
          쿠팡 실시간 최저가로 연결됩니다 · 가격은 시점에 따라 달라질 수 있어요
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.badges.includes("무료배송") && (
            <span className="flex items-center gap-1 rounded-md bg-[#f2f4f6] px-2 py-1 text-[11px] font-semibold text-[#4e5968]">
              <TruckIcon width={13} height={13} />
              무료배송
            </span>
          )}
          {product.badges.includes("오늘출발") && (
            <span className="flex items-center gap-1 rounded-md bg-brand-soft px-2 py-1 text-[11px] font-bold text-brand">
              <ClockIcon width={13} height={13} />
              오늘출발
            </span>
          )}
          {product.badges.includes("최대할인") && (
            <span className="rounded-md bg-[#fff8e6] px-2 py-1 text-[11px] font-bold text-[#b8860b]">
              최대할인
            </span>
          )}
        </div>
      </section>

      {/* 교체주기 카드 */}
      {product.replaceMonths > 0 && (
        <section className="mx-4 mt-4 flex items-center justify-between gap-2 rounded-xl border border-brand/25 bg-brand-soft px-3.5 py-3">
          <div>
            <p className="flex items-center gap-1 text-[11px] font-semibold text-brand">
              <ClockIcon width={13} height={13} />
              교체 주기
            </p>
            <p className="mt-0.5 text-[14px] font-extrabold text-ink">
              {replaceLabel(product.replaceMonths)}
            </p>
            <p className="text-[11px] text-[#8b6b74]">등록하면 D-day로 알려드려요</p>
          </div>
          <TrackerAddButton label={product.name} emoji={category?.emoji ?? "🧽"} months={product.replaceMonths} />
        </section>
      )}

      <div className="px-4 pt-5">
        <AdSlot slotId={ADSENSE_SLOT_DETAIL} label="상품 상세" height={96} />
      </div>

      {/* 규격 */}
      <section className="px-4 pt-6">
        <h2 className="text-[15px] font-extrabold text-ink">규격 · 구성</h2>
        <dl className="mt-2 overflow-hidden rounded-xl border border-line">
          {product.specs.map((s, i) => (
            <div
              key={s.label}
              className={`flex gap-3 px-3 py-2.5 text-[12.5px] ${i % 2 === 0 ? "bg-white" : "bg-[#fafbfc]"}`}
            >
              <dt className="w-[84px] shrink-0 font-semibold text-sub">{s.label}</dt>
              <dd className="font-medium text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 호환 모델 */}
      <section className="px-4 pt-6">
        <h2 className="text-[15px] font-extrabold text-ink">호환 모델</h2>
        <ul className="mt-2 space-y-1.5">
          {product.compatible.map((c) => (
            <li key={c} className="flex gap-1.5 text-[12.5px] leading-relaxed text-[#4e5968]">
              <span className="mt-[2px] text-brand">✔</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 rounded-lg bg-surface px-3 py-2 text-[11px] leading-relaxed text-sub">
          기기 모델명은 제품 뒷면·바닥 스티커에서 확인할 수 있어요. 규격이 다르면 장착되지 않으니 주문 전에 한 번 더 비교해 주세요.
        </p>
      </section>

      {/* 교체 팁 */}
      <section className="px-4 pt-6">
        <h2 className="text-[15px] font-extrabold text-ink">교체 팁</h2>
        <ol className="mt-2 space-y-2">
          {product.tips.map((tip, i) => (
            <li key={tip} className="flex gap-2 text-[12.5px] leading-relaxed text-[#4e5968]">
              <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-[10.5px] font-bold text-brand">
                {i + 1}
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 리뷰 요약 */}
      <section className="px-4 pt-6">
        <div className="flex items-end justify-between">
          <h2 className="text-[15px] font-extrabold text-ink">리뷰 요약</h2>
          <span className="text-[11px] text-sub">구매자 리뷰 {formatPrice(product.reviewCount)}개 정리</span>
        </div>
        <div className="mt-2 flex gap-3 rounded-xl border border-line p-3.5">
          <div className="flex w-[68px] shrink-0 flex-col items-center justify-center border-r border-line pr-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{product.rating.toFixed(1)}</p>
            <div className="mt-1 flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon
                  key={i}
                  width={10}
                  height={10}
                  filled={i < Math.round(product.rating)}
                  className={i < Math.round(product.rating) ? "text-[#ffb400]" : "text-[#dfe3e8]"}
                />
              ))}
            </div>
            <p className="mt-1 text-[10px] text-sub">{formatPrice(product.reviewCount)}개</p>
          </div>
          <p className="text-[12px] leading-[1.62] text-[#4e5968]">{product.reviewSummary}</p>
        </div>
      </section>

      {/* 제휴 고지 */}
      <section className="mx-4 mt-6 rounded-xl bg-surface px-3.5 py-3">
        <p className="text-[10.5px] leading-relaxed text-[#8b95a1]">
          이 페이지에는 제휴 링크가 포함될 수 있습니다. 링크를 통해 구매하면 필터마켓이 일정 수수료를 받을 수 있으며, 구매 가격에는 영향이 없습니다. 상품 정보·가격은 판매처 기준이며, 표시 금액은 참고용입니다.
        </p>
      </section>

      {/* 관련 상품 */}
      {related.length > 0 && (
        <section className="px-4 pt-7">
          <h2 className="text-[15px] font-extrabold text-ink">
            같은 카테고리 상품
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link
            href="/category"
            className="mt-5 flex h-11 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold text-[#4e5968]"
          >
            {CATEGORIES.length}개 카테고리 전체 보기
          </Link>
        </section>
      )}

      <DetailBar productId={product.id} name={product.name} price={product.price} url={url} />
    </div>
  );
}
