import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from "@/data/products";

export function formatPrice(value: number): string {
  return value.toLocaleString("ko-KR");
}

export function discountRate(product: Product): number {
  if (product.listPrice <= product.price) return 0;
  return Math.round(((product.listPrice - product.price) / product.listPrice) * 100);
}

export function replaceLabel(months: number): string {
  if (months <= 0) return "소모품 아님";
  if (months === 1) return "매달 교체";
  if (months >= 12 && months % 12 === 0) return `${months / 12}년마다 교체`;
  return `${months}개월마다 교체`;
}

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/** 쿠팡 검색 URL — 제휴 단축 URL이 있으면 그쪽을 우선 사용 */
export function purchaseUrl(product: Product): string {
  if (product.affiliateUrl && product.affiliateUrl.trim().length > 0) {
    return product.affiliateUrl.trim();
  }
  return `https://www.coupang.com/np/search?q=${encodeURIComponent(product.coupangQuery)}`;
}

/** 상품명·브랜드·호환 모델·요약을 모두 대상으로 하는 간단 검색 */
export function searchProducts(keyword: string, list: Product[] = PRODUCTS): Product[] {
  const q = keyword.trim().toLowerCase();
  if (!q) return list;
  const tokens = q.split(/\s+/);
  return list.filter((p) => {
    const haystack = [
      p.name,
      p.brand,
      p.summary,
      p.unit,
      p.coupangQuery,
      categoryLabel(p.category),
      ...p.compatible,
      ...p.specs.map((s) => s.value),
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  });
}

export function todayISO(): string {
  const now = new Date();
  const tz = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return tz.toISOString().slice(0, 10);
}

export function addMonths(iso: string, months: number): Date {
  const d = new Date(`${iso}T00:00:00`);
  d.setMonth(d.getMonth() + months);
  return d;
}

/** 기준일로부터 경과 일수 (오늘 - 기준일) */
export function daysSince(iso: string): number {
  const start = new Date(`${iso}T00:00:00`).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.floor((today - start) / 86400000);
}

/** 교체 예정일까지 남은 일수 (음수면 지남) */
export function dDay(iso: string, months: number): number {
  const due = addMonths(iso, months).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((due - today) / 86400000);
}

export function formatDate(d: Date): string {
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}
