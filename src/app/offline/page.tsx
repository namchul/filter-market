import Link from "next/link";

export const metadata = { title: "오프라인 상태" };

export default function OfflinePage() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 pt-20 text-center">
      <span className="text-4xl">📴</span>
      <p className="mt-1 text-[16px] font-extrabold text-ink">인터넷 연결이 끊겼어요</p>
      <p className="text-[12.5px] leading-relaxed text-sub">
        저장해 둔 화면은 계속 볼 수 있어요.
        <br />
        연결이 돌아오면 새로고침해 주세요.
      </p>
      <Link
        href="/"
        className="mt-3 flex h-10 items-center justify-center rounded-lg bg-brand px-5 text-[12.5px] font-bold text-white"
      >
        다시 시도
      </Link>
    </div>
  );
}
