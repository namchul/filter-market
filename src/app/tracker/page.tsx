"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";
import { CheckIcon, ClockIcon, PlusIcon, RefreshIcon, TrashIcon } from "@/components/icons";
import { TRACKER_PRESETS } from "@/data/products";
import { addMonths, dDay, daysSince, formatDate, todayISO } from "@/lib/shop";

const MONTH_OPTIONS = [1, 2, 3, 6, 12, 24];

function ddayText(left: number) {
  if (left === 0) return "D-DAY";
  return left > 0 ? `D-${left}` : `D+${Math.abs(left)}`;
}

export default function TrackerPage() {
  const { tracked, ready, addTracked, resetTracked, removeTracked, setQuery } = useApp();
  const router = useRouter();

  const [label, setLabel] = useState("");
  const [months, setMonths] = useState(3);
  const [last, setLast] = useState(todayISO());
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  const sorted = useMemo(
    () => [...tracked].sort((a, b) => dDay(a.last, a.months) - dDay(b.last, b.months)),
    [tracked],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = label.trim();
    if (!name) return;
    addTracked({ label: name, emoji: "🧽", months, last });
    setLabel("");
    setOpen(false);
    setFlash(`'${name}'을(를) 교체주기에 등록했어요`);
    setTimeout(() => setFlash(null), 2600);
  };

  const quickAdd = (preset: (typeof TRACKER_PRESETS)[number]) => {
    addTracked({ label: preset.label, emoji: preset.emoji, months: preset.months, last: todayISO() });
    setFlash(`'${preset.label}' ${preset.months}개월 주기로 등록했어요`);
    setTimeout(() => setFlash(null), 2600);
  };

  const findProducts = (name: string) => {
    setQuery(name.replace(/필터$/, "").trim());
    router.push("/");
  };

  return (
    <div className="px-4 pt-4">
      <h1 className="text-[17px] font-extrabold tracking-tight text-ink">내 집 필터 교체주기</h1>
      <p className="mt-1 pb-1 text-[12px] leading-relaxed text-sub">
        마지막으로 갈아 끼운 날만 적어 두면, 다음 교체일을 D-day로 알려드려요. 저장은 이 기기에만
        됩니다.
      </p>

      {flash && (
        <div className="mt-2 rounded-lg bg-[#1f2937] px-3 py-2 text-[11.5px] font-medium text-white">
          {flash}
        </div>
      )}

      {/* 등록 폼 */}
      <div className="mt-3 rounded-xl border border-line bg-white">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-3.5 py-3"
        >
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
              <PlusIcon width={14} height={14} strokeWidth={2.6} />
            </span>
            필터 교체주기 등록
          </span>
          <span className="text-[11px] text-sub">{open ? "접기" : "열기"}</span>
        </button>

        {open && (
          <form onSubmit={submit} className="animate-fade-up border-t border-line px-3.5 pb-3.5 pt-3">
            <label className="block text-[11px] font-semibold text-sub" htmlFor="tracker-label">
              필터 이름
            </label>
            <input
              id="tracker-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="예) 주방 후드 필터, 다이슨 헤파필터"
              className="mt-1 h-10 w-full rounded-lg border border-line px-3 text-[13px] outline-none focus:border-brand"
              maxLength={30}
              required
            />

            <p className="mt-3 text-[11px] font-semibold text-sub">교체 주기</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {MONTH_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  aria-pressed={months === m}
                  className={`h-8 rounded-lg border px-2.5 text-[11.5px] font-semibold ${
                    months === m
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-[#4e5968]"
                  }`}
                >
                  {m}개월
                </button>
              ))}
            </div>

            <label
              className="mt-3 block text-[11px] font-semibold text-sub"
              htmlFor="tracker-last"
            >
              마지막 교체일
            </label>
            <input
              id="tracker-last"
              type="date"
              value={last}
              max={todayISO()}
              onChange={(e) => setLast(e.target.value || todayISO())}
              className="mt-1 h-10 w-full rounded-lg border border-line px-3 text-[13px] outline-none focus:border-brand"
            />

            <button
              type="submit"
              className="mt-3.5 h-10 w-full rounded-lg bg-brand text-[13px] font-bold text-white active:bg-brand-dark"
            >
              등록하기
            </button>
          </form>
        )}
      </div>

      {/* 자주 쓰는 필터 빠른 등록 */}
      <section className="mt-4">
        <p className="text-[11.5px] font-bold text-ink">자주 쓰는 필터 빠른 등록</p>
        <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1">
          {TRACKER_PRESETS.map((preset) => {
            const added = tracked.some((t) => t.label === preset.label);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => (added ? undefined : quickAdd(preset))}
                disabled={added}
                className={`flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold ${
                  added
                    ? "border-line bg-surface text-[#aab1ba]"
                    : "border-line bg-white text-[#4e5968] active:bg-surface"
                }`}
              >
                <span aria-hidden>{preset.emoji}</span>
                {preset.label}
                <span className="text-[10px] text-sub">{preset.months}개월</span>
                {added ? (
                  <CheckIcon width={12} height={12} className="text-brand" strokeWidth={2.6} />
                ) : (
                  <PlusIcon width={12} height={12} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 등록된 필터 목록 */}
      <section className="mt-5">
        <div className="flex items-end justify-between">
          <h2 className="text-[15px] font-extrabold text-ink">등록된 필터</h2>
          <span className="text-[11px] text-sub">{tracked.length}개</span>
        </div>

        {!ready ? (
          <div className="mt-3 h-24 animate-pulse rounded-xl bg-surface" />
        ) : sorted.length === 0 ? (
          <div className="mt-3 rounded-xl border border-dashed border-[#dfe3e8] px-4 py-8 text-center">
            <p className="text-[13px] font-semibold text-ink">아직 등록한 필터가 없어요</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-sub">
              위에서 자주 쓰는 필터를 한 번 눌러 보세요.
              <br />
              교체일을 놓치면 흡입력·정수 성능이 떨어져요.
            </p>
          </div>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {sorted.map((item) => {
              const left = dDay(item.last, item.months);
              const total = item.months * 30.44;
              const passed = Math.min(100, Math.max(0, Math.round((daysSince(item.last) / total) * 100)));
              const urgent = left <= 0;
              const soon = left > 0 && left <= 14;
              const due = addMonths(item.last, item.months);

              return (
                <li key={item.id} className="rounded-xl border border-line bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[13.5px] font-bold text-ink">
                        <span aria-hidden>{item.emoji}</span>
                        <span className="truncate">{item.label}</span>
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-sub">
                        <ClockIcon width={12} height={12} />
                        {item.months}개월 주기 · 마지막 {item.last.replaceAll("-", ".")}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p
                        className={`text-[19px] font-extrabold leading-none ${
                          urgent ? "text-[#f04452]" : soon ? "text-[#f59e0b]" : "text-ink"
                        }`}
                      >
                        {ddayText(left)}
                      </p>
                      <p className="mt-1 text-[10px] font-medium text-sub">
                        {urgent ? "교체할 때예요" : `${formatDate(due)} 예정`}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#eef0f3]">
                    <div
                      className={`h-full rounded-full ${
                        urgent ? "bg-[#f04452]" : soon ? "bg-[#f59e0b]" : "bg-brand"
                      }`}
                      style={{ width: `${passed}%` }}
                    />
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        resetTracked(item.id);
                        setFlash(`'${item.label}' 교체일을 오늘로 기록했어요`);
                        setTimeout(() => setFlash(null), 2600);
                      }}
                      className="flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-brand-soft text-[11.5px] font-bold text-brand active:bg-[#ffe0e9]"
                    >
                      <RefreshIcon width={13} height={13} />
                      오늘 교체했어요
                    </button>
                    <button
                      type="button"
                      onClick={() => findProducts(item.label)}
                      className="flex h-8 shrink-0 items-center justify-center rounded-lg border border-line px-2.5 text-[11.5px] font-semibold text-[#4e5968]"
                    >
                      맞는 필터 보기
                    </button>
                    <button
                      type="button"
                      aria-label={`${item.label} 삭제`}
                      onClick={() => removeTracked(item.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-[#aab1ba]"
                    >
                      <TrashIcon width={14} height={14} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="mt-6 rounded-xl bg-surface px-3.5 py-3">
        <p className="text-[10.5px] leading-relaxed text-[#8b95a1]">
          교체주기는 제조사 권장 기준(후드 필터 3개월, 헤파필터 6~12개월 등)을 참고한 값이에요. 반려동물이
          있거나 미세먼지가 심한 지역이라면 20~30% 짧게 잡는 것이 좋아요. 등록한 내용은 서버로 전송되지 않고
          이 브라우저에만 저장됩니다.
        </p>
      </div>

      <Link
        href="/"
        className="mt-4 flex h-11 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold text-[#4e5968]"
      >
        필터 상품 둘러보기
      </Link>
    </div>
  );
}
