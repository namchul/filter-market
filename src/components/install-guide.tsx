"use client";

import { useEffect, useState } from "react";

type Platform = "ios" | "android" | "desktop";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallGuide() {
  const [platform, setPlatform] = useState<Platform>("desktop");
  const [standalone, setStandalone] = useState(false);
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua)) setPlatform("ios");
    else if (/Android/i.test(ua)) setPlatform("android");

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setStandalone(isStandalone);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const install = async () => {
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setPromptEvent(null);
  };

  return (
    <div className="rounded-xl border border-line bg-white p-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-ink">홈 화면에 추가하기</p>
        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">
          무료
        </span>
      </div>
      <p className="mt-1 text-[11.5px] leading-relaxed text-sub">
        앱처럼 전체 화면으로 열리고, 한 번 열면 최근 본 화면은 오프라인에서도 보여요.
      </p>

      {standalone || installed ? (
        <p className="mt-2 rounded-lg bg-[#e9f7ef] px-3 py-2 text-[11.5px] font-semibold text-[#1a7f45]">
          이미 앱으로 설치되어 실행 중이에요. 👍
        </p>
      ) : (
        <div className="mt-2.5 space-y-2">
          {platform === "ios" && (
            <ol className="space-y-1.5 text-[11.5px] leading-relaxed text-[#4e5968]">
              <li>
                1. 사파리 하단의 <b>공유</b> 버튼(□↑)을 누릅니다.
              </li>
              <li>
                2. 목록에서 <b>홈 화면에 추가</b>를 선택합니다.
              </li>
              <li>
                3. 오른쪽 위 <b>추가</b>를 누르면 끝!
              </li>
            </ol>
          )}
          {platform === "android" && (
            <ol className="space-y-1.5 text-[11.5px] leading-relaxed text-[#4e5968]">
              <li>
                1. 크롬 오른쪽 위 <b>⋮</b> 메뉴를 엽니다.
              </li>
              <li>
                2. <b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 선택합니다.
              </li>
              <li>3. 설치를 누르면 앱 목록에 추가됩니다.</li>
            </ol>
          )}
          {platform === "desktop" && (
            <p className="text-[11.5px] leading-relaxed text-[#4e5968]">
              크롬 주소창 오른쪽의 <b>설치</b> 아이콘을 누르거나, 모바일에서 접속해 홈 화면에 추가하면 앱처럼
              쓸 수 있어요.
            </p>
          )}

          {promptEvent && (
            <button
              type="button"
              onClick={install}
              className="h-9 w-full rounded-lg bg-brand text-[12px] font-bold text-white"
            >
              지금 설치하기
            </button>
          )}
        </div>
      )}
    </div>
  );
}
