"use client";

import Link from "next/link";
import { useApp } from "@/components/app-provider";
import InstallGuide from "@/components/install-guide";
import { ChevronRightIcon, HeartIcon, CalendarIcon, RefreshIcon, UserIcon } from "@/components/icons";
import { PRODUCTS } from "@/data/products";
import { CONTACT_EMAIL, COUPANG_PARTNERS_ID, SITE_NAME } from "@/lib/site";

export default function MyPage() {
  const { wishlist, tracked, ready, setQuery } = useApp();

  const clearAll = () => {
    if (typeof window === "undefined") return;
    const ok = window.confirm("찜 목록과 교체주기 기록을 모두 지울까요? 이 기기에서만 삭제됩니다.");
    if (!ok) return;
    window.localStorage.removeItem("filter-market:wishlist:v1");
    window.localStorage.removeItem("filter-market:tracker:v1");
    window.location.reload();
  };

  return (
    <div className="px-4 pt-4">
      <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-[#fff1f4] to-[#fff8f2] p-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-card">
          <UserIcon width={26} height={26} />
        </span>
        <div>
          <p className="text-[15px] font-extrabold text-ink">필터마켓</p>
          <p className="text-[11.5px] text-sub">우리 집 필터·생필품, 교체주기까지 함께</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-line rounded-xl border border-line">
        <Link href="/wishlist" className="flex flex-col items-center py-3">
          <HeartIcon width={19} height={19} className="text-brand" />
          <p className="mt-1 text-[15px] font-extrabold text-ink">{ready ? wishlist.length : "-"}</p>
          <p className="text-[10.5px] text-sub">찜한 상품</p>
        </Link>
        <Link href="/tracker" className="flex flex-col items-center py-3">
          <CalendarIcon width={19} height={19} className="text-brand" />
          <p className="mt-1 text-[15px] font-extrabold text-ink">{ready ? tracked.length : "-"}</p>
          <p className="text-[10.5px] text-sub">교체주기</p>
        </Link>
        <Link href="/category" className="flex flex-col items-center py-3">
          <RefreshIcon width={19} height={19} className="text-brand" />
          <p className="mt-1 text-[15px] font-extrabold text-ink">{PRODUCTS.length}</p>
          <p className="text-[10.5px] text-sub">등록 상품</p>
        </Link>
      </div>

      <div className="mt-4">
        <InstallGuide />
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <Link href="/tracker" className="flex items-center justify-between border-b border-line px-3.5 py-3 text-[12.5px] font-medium text-ink">
          내 필터 교체주기 관리
          <ChevronRightIcon width={16} height={16} className="text-[#c9cdd2]" />
        </Link>
        <Link href="/about" className="flex items-center justify-between border-b border-line px-3.5 py-3 text-[12.5px] font-medium text-ink">
          필터마켓 소개
          <ChevronRightIcon width={16} height={16} className="text-[#c9cdd2]" />
        </Link>
        <Link href="/privacy" className="flex items-center justify-between border-b border-line px-3.5 py-3 text-[12.5px] font-medium text-ink">
          개인정보 처리방침
          <ChevronRightIcon width={16} height={16} className="text-[#c9cdd2]" />
        </Link>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="flex items-center justify-between border-b border-line px-3.5 py-3 text-[12.5px] font-medium text-ink"
        >
          문의하기
          <span className="text-[11px] text-sub">{CONTACT_EMAIL}</span>
        </a>
        <button
          type="button"
          onClick={() => {
            setQuery("");
            clearAll();
          }}
          className="flex w-full items-center justify-between px-3.5 py-3 text-[12.5px] font-medium text-[#8b95a1]"
        >
          내 저장 데이터 지우기 (찜·교체주기)
          <span className="text-[11px] text-[#c9cdd2]">기기에서 삭제</span>
        </button>
      </div>

      <div className="mt-4 rounded-xl bg-surface px-3.5 py-3">
        <p className="text-[11px] font-bold text-ink">구매 안내</p>
        <ul className="mt-1.5 space-y-1 text-[10.5px] leading-relaxed text-[#8b95a1]">
          <li>
            · 상품 구매는 쿠팡 검색 페이지로 연결되며, 결제·배송·교환·환불은 쿠팡과 판매자가 담당합니다.
          </li>
          <li>· 이 페이지에는 제휴 링크가 포함될 수 있으며, 구매 시 {SITE_NAME}이 수수료를 받을 수 있습니다.</li>
          <li>· 파트너스 ID: {COUPANG_PARTNERS_ID} (링크 교체 시 상품 데이터만 수정하면 됩니다)</li>
          <li>· 표시 가격은 참고용이며 실시간 최저가와 다를 수 있습니다.</li>
        </ul>
      </div>

      <p className="py-5 text-center text-[10px] text-[#c9cdd2]">
        {SITE_NAME} v1.0 · 교체주기 기록은 서버로 전송되지 않습니다
      </p>
    </div>
  );
}
