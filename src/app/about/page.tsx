import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeftIcon } from "@/components/icons";
import { CONTACT_EMAIL, COUPANG_PARTNERS_ID, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "사이트 소개",
  description: `${SITE_NAME} — 가정용 교체 필터와 생필품을 규격·교체주기와 함께 정리한 모바일 쇼핑 안내 사이트.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="px-4 pb-10 pt-2">
      <div className="flex items-center gap-1">
        <Link href="/my" aria-label="뒤로" className="flex h-9 w-9 items-center justify-center rounded-full active:bg-surface">
          <ChevronLeftIcon width={22} height={22} />
        </Link>
        <h1 className="text-[17px] font-extrabold tracking-tight text-ink">사이트 소개</h1>
      </div>

      <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#ff5c86] to-[#ff3b6b] px-4 py-5 text-white">
        <p className="text-[11px] font-semibold text-white/80">가정용 교체 필터·생필품</p>
        <p className="mt-1 text-[19px] font-extrabold leading-snug">
          {SITE_NAME}
          <span className="ml-1 text-[13px] font-semibold text-white/90">{SITE_TAGLINE}</span>
        </p>
        <p className="mt-2 text-[11.5px] leading-relaxed text-white/90">
          후드 필터부터 청소기 헤파필터, 공기청정기·가습기 필터, 샤워기 녹물필터, 냉장고·정수기 필터까지.
          매번 사야 하는 소모품을 규격과 교체주기로 정리했습니다.
        </p>
      </div>

      <div className="mt-5 space-y-5 text-[12.5px] leading-[1.75] text-[#4e5968]">
        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">왜 만들었나요</h2>
          <p className="mt-1">
            필터는 한 번 사면 끝이 아니라 3개월·6개월마다 다시 사야 하는 물건입니다. 그런데 기기마다 규격이
            다르고, 모델명을 모르면 엉뚱한 걸 사기 쉽습니다. {SITE_NAME}은 ① 내 기기에 맞는 규격인지,
            ② 언제 갈아야 하는지를 상품마다 함께 보여 주는 데 집중합니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">상품 정보는 어떻게 정리했나요</h2>
          <ul className="mt-1 space-y-1">
            <li>· 제조사·판매처가 공개한 규격과 호환 모델 정보를 기준으로 표를 만들었습니다.</li>
            <li>· 교체주기는 제조사 권장 기준(후드 3개월, 헤파 6~12개월 등)을 참고했습니다.</li>
            <li>· 리뷰 요약은 실제 구매 후기에서 반복되는 의견을 정리한 것이며, 개별 후기 원문과 다를 수 있습니다.</li>
            <li>· 표시 가격은 작성 시점의 시중가를 참고한 값으로, 실시간 최저가와 차이가 있을 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">구매는 어디서 하나요</h2>
          <p className="mt-1">
            상세 페이지의 “최저가 구매하기” 버튼을 누르면 쿠팡에서 해당 상품을 검색한 결과로 이동합니다.
            결제·배송·교환·환불은 쿠팡과 판매자가 처리하며, {SITE_NAME}은 결제에 관여하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">수익 구조 (투명하게)</h2>
          <p className="mt-1">
            이 사이트에는 쿠팡파트너스 제휴 링크(파트너스 ID {COUPANG_PARTNERS_ID})가 포함될 수 있고, 링크를
            통해 구매가 이루어지면 일정 수수료를 받습니다. 구매 가격은 같으며, 상품을 소개하는 순서나
            교체주기 안내가 수수료 때문에 달라지지 않습니다. 사이트에는 Google AdSense 광고도 게재됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">꼭 확인해 주세요</h2>
          <p className="mt-1">
            같은 기기라도 출시 연도에 따라 규격이 다를 수 있습니다. 주문 전에 기기 모델명을 한 번 더 확인해
            주세요. 잘못된 정보를 발견하시면 알려 주시면 바로 고치겠습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">문의</h2>
          <p className="mt-1">
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </div>

      <div className="mt-7 flex gap-2">
        <Link
          href="/privacy"
          className="flex h-10 flex-1 items-center justify-center rounded-lg border border-line text-[12px] font-semibold text-[#4e5968]"
        >
          개인정보 처리방침
        </Link>
        <Link
          href="/"
          className="flex h-10 flex-1 items-center justify-center rounded-lg bg-brand text-[12px] font-bold text-white"
        >
          필터 둘러보기
        </Link>
      </div>
    </div>
  );
}
