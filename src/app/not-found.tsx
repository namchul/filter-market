import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 pt-20 text-center">
      <span className="text-4xl">🧽</span>
      <p className="mt-1 text-[16px] font-extrabold text-ink">페이지를 찾을 수 없어요</p>
      <p className="text-[12.5px] leading-relaxed text-sub">
        상품이 판매 종료되었거나 주소가 바뀌었을 수 있어요.
      </p>
      <Link
        href="/"
        className="mt-3 flex h-10 items-center justify-center rounded-lg bg-brand px-5 text-[12.5px] font-bold text-white"
      >
        홈으로 가기
      </Link>
    </div>
  );
}
