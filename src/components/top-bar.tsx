"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { CloseIcon, HeartIcon, SearchIcon } from "@/components/icons";

export default function TopBar() {
  const { query, setQuery, wishlist } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <header className="fixed-in-frame top-0 z-30 border-b border-line bg-white">
      <div className="flex h-[52px] items-center justify-between px-4">
        <Link href="/" aria-label="필터마켓 홈" className="flex items-baseline gap-1.5">
          <span className="text-[21px] font-extrabold tracking-tight text-brand">필터마켓</span>
          <span className="text-[10px] font-semibold text-sub">HOME FILTER</span>
        </Link>
        <Link
          href="/wishlist"
          aria-label={`찜한 상품 ${wishlist.length}개`}
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink active:bg-surface"
        >
          <HeartIcon width={22} height={22} />
          {wishlist.length > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
              {wishlist.length > 99 ? "99+" : wishlist.length}
            </span>
          )}
        </Link>
      </div>

      <div className="px-4 pb-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!onHome) router.push("/");
          }}
          role="search"
          className="flex h-11 items-center gap-2 rounded-xl bg-surface px-3"
        >
          <SearchIcon width={19} height={19} className="shrink-0 text-sub" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!onHome) router.push("/");
            }}
            placeholder="후드필터, 다이슨 헤파필터 검색"
            aria-label="상품 검색"
            className="h-full w-full bg-transparent text-[14px] font-medium text-ink outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="검색어 지우기"
              onClick={() => setQuery("")}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dfe3e8] text-white"
            >
              <CloseIcon width={13} height={13} strokeWidth={2.6} />
            </button>
          )}
        </form>
      </div>
    </header>
  );
}
