import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { AppProvider } from "@/components/app-provider";
import TopBar from "@/components/top-bar";
import BottomNav from "@/components/bottom-nav";
import ServiceWorkerRegister from "@/components/service-worker-register";
import { ADSENSE_PUBLISHER_ID } from "@/lib/adsense";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — 가정용 교체 필터·생필품`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "레인지후드 필터, 무선청소기 헤파필터, 공기청정기·가습기 필터, 샤워기 녹물필터, 냉장고·정수기 필터까지. 우리 집 필터를 규격·교체주기와 함께 한 번에 찾는 모바일 쇼핑.",
  applicationName: SITE_NAME,
  manifest: "/manifest.json",
  keywords: [
    "후드필터",
    "레인지후드 필터",
    "무선청소기 헤파필터",
    "공기청정기 필터",
    "가습기 필터",
    "샤워기 필터",
    "냉장고 탈취필터",
    "정수기 필터",
    "교체주기",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: "우리 집 필터 교체주기까지 챙겨 주는 필터·생필품 전문 쇼핑.",
    locale: "ko_KR",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: "레인지후드부터 샤워기 필터까지, 규격과 교체주기로 찾는 모바일 쇼핑.",
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "google-adsense-account": ADSENSE_PUBLISHER_ID,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-sans antialiased">
        <Script
          id="adsbygoogle-init"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
          crossOrigin="anonymous"
        />
        <AppProvider>
          <div className="app-frame">
            <TopBar />
            <main className="min-h-[calc(100vh-104px)] pb-[86px] pt-[104px]">{children}</main>
            <BottomNav />
          </div>
        </AppProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
