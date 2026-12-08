import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeftIcon } from "@/components/icons";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: `${SITE_NAME}의 개인정보 처리방침 — 회원가입 없이 이용하며, 찜·교체주기 기록은 이용자 기기에만 저장됩니다.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="px-4 pb-10 pt-2">
      <div className="flex items-center gap-1">
        <Link href="/my" aria-label="뒤로" className="flex h-9 w-9 items-center justify-center rounded-full active:bg-surface">
          <ChevronLeftIcon width={22} height={22} />
        </Link>
        <h1 className="text-[17px] font-extrabold tracking-tight text-ink">개인정보 처리방침</h1>
      </div>
      <p className="mt-1 text-[11px] text-sub">시행일: 2026년 12월 9일</p>

      <div className="mt-4 space-y-5 text-[12.5px] leading-[1.75] text-[#4e5968]">
        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">1. 수집하는 개인정보</h2>
          <p className="mt-1">
            {SITE_NAME}은 회원가입과 로그인이 없으며, 이름·전화번호·주소·결제정보를 직접 수집하거나 서버에
            저장하지 않습니다. 찜 목록과 교체주기(D-day) 기록은 이용자의 브라우저 localStorage에만
            저장되고 외부로 전송되지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">2. 자동으로 생성되는 정보</h2>
          <p className="mt-1">
            사이트 운영을 위해 호스팅 사업자(Vercel Inc.)가 접속 기록(IP 주소, 브라우저 정보, 접속 시각)을
            처리할 수 있습니다. 이는 서비스 안정성과 보안 목적이며, 운영자가 개별 이용자를 식별하는 데
            사용하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">3. 광고와 쿠키</h2>
          <p className="mt-1">
            본 사이트는 Google AdSense 광고를 게재할 수 있습니다. Google 및 그 파트너는 쿠키를 사용해
            이용자의 이전 방문 기록을 기반으로 광고를 표시할 수 있습니다. 맞춤 광고는{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline"
            >
              Google 광고 설정
            </a>
            에서 끌 수 있으며, 브라우저 설정에서 쿠키를 차단할 수도 있습니다. 쿠키를 차단해도 사이트 이용에는
            제한이 없습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">4. 제휴 링크</h2>
          <p className="mt-1">
            상품의 “최저가 구매하기” 버튼은 쿠팡(주)으로 연결되며, 이때 쿠팡의 제휴 추적 쿠키가 설정될 수
            있습니다. 구매·배송·결제·환불은 쿠팡과 해당 판매자의 이용약관 및 개인정보 처리방침이 적용됩니다.
            본 사이트는 결제 정보를 받지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">5. 제3자 제공</h2>
          <p className="mt-1">
            운영자는 이용자의 개인정보를 제3자에게 판매하거나 제공하지 않습니다. 다만 위 2~4항에 적힌
            호스팅·광고·제휴 서비스는 각 사업자의 정책에 따라 정보를 처리합니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">6. 이용자의 권리</h2>
          <p className="mt-1">
            마이 탭의 “내 저장 데이터 지우기”를 누르거나 브라우저의 사이트 데이터 삭제 기능을 사용하면
            찜 목록·교체주기 기록이 즉시 삭제됩니다. 서버에 보관하는 정보가 없으므로 별도의 삭제 요청은
            필요하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">7. 아동의 개인정보</h2>
          <p className="mt-1">
            본 사이트는 만 14세 미만 아동을 주 이용 대상으로 하지 않으며, 아동의 개인정보를 의도적으로
            수집하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">8. 문의</h2>
          <p className="mt-1">
            개인정보 처리에 관한 문의는{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand underline">
              {CONTACT_EMAIL}
            </a>
            로 보내 주세요.
          </p>
        </section>

        <section>
          <h2 className="text-[13.5px] font-extrabold text-ink">9. 고지의 의무</h2>
          <p className="mt-1">
            이 방침이 변경될 경우 본 페이지에 변경 내용과 시행일을 게시합니다. 운영 주소: {SITE_URL}
          </p>
        </section>
      </div>

      <div className="mt-8 flex gap-2">
        <Link
          href="/about"
          className="flex h-10 flex-1 items-center justify-center rounded-lg border border-line text-[12px] font-semibold text-[#4e5968]"
        >
          사이트 소개
        </Link>
        <Link
          href="/"
          className="flex h-10 flex-1 items-center justify-center rounded-lg bg-brand text-[12px] font-bold text-white"
        >
          홈으로
        </Link>
      </div>
    </div>
  );
}
