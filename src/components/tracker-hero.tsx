"use client";

import Link from "next/link";
import { useApp } from "@/components/app-provider";
import { ChevronRightIcon, ClockIcon, RefreshIcon } from "@/components/icons";
import { dDay, formatDate, addMonths } from "@/lib/shop";

export default function TrackerHero() {
  const { tracked, ready } = useApp();

  if (!ready) {
    return <div className="mx-4 h-[104px] animate-pulse rounded-2xl bg-surface" />;
  }

  if (tracked.length === 0) {
    return (
      <Link
        href="/tracker"
        className="mx-4 flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff5c86] to-[#ff3b6b] px-4 py-4 text-white shadow-card"
      >
        <div>
          <p className="text-[11px] font-semibold text-white/80">내 집 필터 다이어리</p>
          <p className="mt-0.5 text-[15px] font-bold leading-snug">
            필터 교체일, 잊지 않게
            <br />
            챙겨 드릴게요
          </p>
          <p className="mt-1 text-[11.5px] text-white/85">한 번 등록하면 D-day로 알려드려요</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20">
          <RefreshIcon width={22} height={22} />
        </span>
      </Link>
    );
  }

  const sorted = [...tracked].sort((a, b) => dDay(a.last, a.months) - dDay(b.last, b.months));
  const next = sorted[0];
  const left = dDay(next.last, next.months);
  const due = addMonths(next.last, next.months);
  const overdue = left < 0;

  return (
    <Link
      href="/tracker"
      className="mx-4 block overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff5c86] to-[#ff2f63] px-4 py-4 text-white shadow-card"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold text-white/80">가장 급한 필터</p>
          <p className="mt-1 flex items-center gap-1.5 text-[15px] font-bold">
            <span aria-hidden>{next.emoji}</span>
            {next.label}
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold">
              {next.months}개월 주기
            </span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11.5px] text-white/85">
            <ClockIcon width={12} height={12} />
            다음 교체 {formatDate(due)} · 마지막 {next.last.replaceAll("-", ".")}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[26px] font-extrabold leading-none">
            {overdue ? `+${Math.abs(left)}` : left === 0 ? "D-DAY" : left}
          </p>
          <p className="mt-[3px] text-[10.5px] font-semibold text-white/80">
            {overdue ? "일 지났어요" : left === 0 ? "오늘이에요" : "일 남았어요"}
          </p>
        </div>
      </div>

      {tracked.length > 1 && (
        <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5 text-[11.5px]">
          <span className="text-white/85">등록한 필터 {tracked.length}개</span>
          <span className="flex items-center gap-0.5 font-semibold text-white">
            교체주기 관리
            <ChevronRightIcon width={13} height={13} />
          </span>
        </div>
      )}
    </Link>
  );
}
