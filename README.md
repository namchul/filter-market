# 필터마켓 (filter-market)

> 가정용 교체 필터·생필품 쇼핑 PWA — Next.js 15 App Router, Vercel Hobby 배포.

가정용 **교체 필터·생필품** 전문 모바일 쇼핑 웹앱(PWA). 에이블리 스타일의 모바일 셸 + 교체주기 D-day 트래커.

- 공개 주소: **https://filter-market.vercel.app** (Vercel Hobby, 무료)
- GitHub: https://github.com/namchul/filter-market
- 스택: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · PWA(manifest + service worker)

## 화면

| 경로 | 내용 |
| --- | --- |
| `/` | 홈 — 고정 검색바, 카테고리 칩(전체·후드·청소기·공청기·욕실·소모품), 인기 필터 가로 스크롤, 2열 상품 그리드 |
| `/category` | 카테고리 카드 + 카테고리별 상품 |
| `/product/[slug]` | 상세 — 규격·호환 모델·교체 팁·리뷰 요약·교체주기 등록·최저가 구매 CTA |
| `/tracker` | 내 집 필터 교체주기(D-day) — localStorage 저장 |
| `/wishlist` | 찜한 상품 |
| `/my` | 마이 — 홈 화면 추가(앱 설치) 안내, 데이터 삭제, 문의 |
| `/privacy`, `/about` | 개인정보 처리방침, 사이트 소개 |

하단 탭: 홈 · 카테고리 · 교체주기 · 찜 · 마이 (상품 상세에서는 구매 CTA만)

## 쿠팡파트너스 링크 넣는 법 (코드 수정 없이)

`src/data/products.ts` 의 상품 객체에 `affiliateUrl` 한 줄만 추가하면 됩니다.

```ts
{
  id: "VC-201",
  slug: "dyson-hepa-2p",
  ...
  coupangQuery: "다이슨 V15 호환 헤파필터 2개입",
  affiliateUrl: "https://link.coupang.com/a/XXXXXX", // ← 파트너스(AF1817907) 단축 URL
}
```

- `affiliateUrl` 이 없으면 `coupangQuery` 로 `https://www.coupang.com/np/search?q=...` 검색 URL을 만들어 씁니다.
- 파트너스 ID 상수는 `src/lib/site.ts` 의 `COUPANG_PARTNERS_ID` 입니다.
- 가격(`price`/`listPrice`)은 표시용이므로, 링크를 넣을 때 실제 판매가로 맞춰 주세요.

## 광고

- 애드센스 게시자 ID: `ca-pub-3759470789709783` (`src/lib/adsense.ts`), `public/ads.txt` 포함.
- 광고 단위 ID를 넣으면 실제 광고가 뜹니다: `NEXT_PUBLIC_ADSENSE_SLOT_HOME`, `NEXT_PUBLIC_ADSENSE_SLOT_DETAIL`.
  없으면 “광고 영역” 자리 표시만 보입니다.

## 로컬 실행

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build
```

## 배포

- **https://filter-market.vercel.app** — Vercel Hobby 프로젝트 `filter-market`(팀 namchul).
  GitHub `namchul/filter-market` main 브랜치와 연결되어 있어 main 에 푸시하면 자동 재배포됩니다.
- 첫 배포: 커밋 `c35f087` (49초, Ready, Production) → 최신: 커밋 `9328a02` (29초, Ready)
- Vercel 대시보드 UI가 원격 브라우저에서 데이터를 못 불러와, 프로젝트 생성 후에는 **커밋 푸시로 배포를 트리거**했습니다.
  (Vercel GitHub App 접근 범위에 이 저장소를 추가해야 Import 목록에 나타납니다.)
- 이 작업 환경은 Pickle 의 GitHub 연결이 끊겨 있어 `git push` 대신 REST API 로 올립니다:

```bash
cd /workspace && GITHUB_TOKEN=$(sed -E 's#https://[^:]+:([^@]+)@.*#\1#' .git-credentials) \
  python3 projects/china-poten-deploy/push_github.py /workspace/projects/home-filter-shop namchul/filter-market main "커밋 메시지"
```

## 데이터·개인정보

- 회원가입·로그인·서버 DB 없음. 찜/교체주기는 브라우저 localStorage 에만 저장.
- 상품 구매는 쿠팡으로 연결되며, 모든 페이지에 제휴 고지 문구가 있습니다.
- 상품 이미지는 AI로 생성한 참고 이미지입니다(실제 판매 상품 사진 아님). 링크 연결 시 실제 상품 이미지로 교체 권장.
