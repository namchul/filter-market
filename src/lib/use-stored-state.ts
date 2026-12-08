"use client";

import { useCallback, useEffect, useState } from "react";

const EVENT = "filter-market:store-change";

function readValue<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeValue<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // 저장 공간이 없거나 시크릿 모드인 경우 조용히 넘어간다.
  }
}

/**
 * localStorage 를 React 상태처럼 쓰는 훅.
 * - 같은 탭의 다른 컴포넌트는 커스텀 이벤트로, 다른 탭은 storage 이벤트로 동기화된다.
 */
export function useStoredState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readValue(key, fallback));
    setReady(true);
    const sync = () => setValue(readValue(key, fallback));
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
    // fallback 은 모듈 상수라 의존성에서 제외한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        writeValue(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  return [value, update, ready] as const;
}
