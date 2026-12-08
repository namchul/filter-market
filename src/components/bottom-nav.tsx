"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { CalendarIcon, GridIcon, HeartIcon, HomeIcon, UserIcon } from "@/components/icons";

const TABS = [
  { href: "/", label: "홈", Icon: HomeIcon },
  { href: "/category", label: "카테고리", Icon: GridIcon },
  { href: "/tracker", label: "교체주기", Icon: CalendarIcon },
  { href: "/wishlist", label: "찜", Icon: HeartIcon },
  { href: "/my", label: "마이", Icon: UserIcon },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { wishlist, tracked } = useApp();

  // 상품 상세에서는 구매 버튼만 남기고 하단 탭을 숨긴다 (에이블리와 같은 방식)
  if (pathname.startsWith("/product/")) return null;

  return (
    <nav
      className="fixed-in-frame bottom-0 z-30 border-t border-line bg-white"
      style={{ paddingBottom: "var(--safe-b)" }}
      aria-label="주요 메뉴"
    >
      <ul className="flex h-[62px] items-stretch">
        {TABS.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          const count =
            href === "/wishlist" ? wishlist.length : href === "/tracker" ? tracked.length : 0;
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-[3px] ${
                  active ? "text-brand" : "text-[#9aa1ab]"
                }`}
              >
                <span className="relative">
                  <Icon width={23} height={23} strokeWidth={active ? 2.1 : 1.8} />
                  {count > 0 && (
                    <span className="absolute -right-2 -top-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-brand px-[3px] text-[9px] font-bold leading-none text-white">
                      {count > 9 ? "9+" : count}
                    </span>
                  )}
                </span>
                <span className={`text-[10.5px] ${active ? "font-bold" : "font-medium"}`}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
