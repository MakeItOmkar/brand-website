"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const CONSENT_KEY = "makeit4u-analytics-consent";

type Consent = "accepted" | "denied";

function classifyBrowser(userAgent: string) {
  if (/Edg\//i.test(userAgent)) return "edge";
  if (/OPR\/|Opera/i.test(userAgent)) return "opera";
  if (/Firefox\//i.test(userAgent)) return "firefox";
  if (/Chrome\//i.test(userAgent) && !/Edg\//i.test(userAgent)) return "chrome";
  if (/Safari\//i.test(userAgent)) return "safari";
  return "other";
}

function classifyOperatingSystem(userAgent: string) {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Windows/i.test(userAgent)) return "windows";
  if (/Mac OS|Macintosh/i.test(userAgent)) return "macos";
  if (/CrOS/i.test(userAgent)) return "chromeos";
  if (/Linux/i.test(userAgent)) return "linux";
  return "other";
}

function classifyDevice(userAgent: string) {
  if (/iPad|Tablet/i.test(userAgent)) return "tablet";
  if (/Mobi|iPhone|Android/i.test(userAgent)) return "mobile";
  return "desktop";
}

function getSessionId() {
  let sessionId = window.sessionStorage.getItem("makeit4u-session");
  if (!sessionId) {
    sessionId = window.crypto.randomUUID();
    window.sessionStorage.setItem("makeit4u-session", sessionId);
  }
  return sessionId;
}

function getUtmParameters() {
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
      .map((key) => [key, params.get(key)?.slice(0, 100)])
      .filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}

export function AnalyticsConsent() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const sentPageRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      if (stored === "accepted" || stored === "denied") {
        setConsent(stored);
      }
    } catch {
      console.warn("[analytics] Consent preferences could not be loaded.");
    }
    setReady(true);

    const openPreferences = () => setConsent(null);
    window.addEventListener("analytics-preferences", openPreferences);
    return () =>
      window.removeEventListener("analytics-preferences", openPreferences);
  }, []);

  useEffect(() => {
    if (consent !== "accepted" || !pathname) {
      sentPageRef.current = null;
      return;
    }
    const pageKey = `${pathname}${window.location.search}`;
    if (sentPageRef.current === pageKey) return;
    sentPageRef.current = pageKey;

    const userAgent = window.navigator.userAgent;
    const referrer = document.referrer
      ? new URL(document.referrer).origin
      : null;

    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        consent: true,
        eventType: "page_view",
        sessionId: getSessionId(),
        pagePath: pathname,
        referrer,
        utm: getUtmParameters(),
        browser: classifyBrowser(userAgent),
        operatingSystem: classifyOperatingSystem(userAgent),
        device: classifyDevice(userAgent),
      }),
    });
  }, [consent, pathname]);

  useEffect(() => {
    if (consent !== "accepted") return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const cta = target.closest<HTMLElement>("[data-analytics-cta]");
      const ctaId = cta?.dataset.analyticsCta;
      if (!ctaId) return;

      const userAgent = window.navigator.userAgent;
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          consent: true,
          eventType: "cta_click",
          ctaId,
          sessionId: getSessionId(),
          pagePath: window.location.pathname,
          referrer: document.referrer
            ? new URL(document.referrer).origin
            : null,
          utm: getUtmParameters(),
          browser: classifyBrowser(userAgent),
          operatingSystem: classifyOperatingSystem(userAgent),
          device: classifyDevice(userAgent),
        }),
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  const chooseConsent = (choice: Consent) => {
    setConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      console.warn("[analytics] Consent preference could not be saved.");
    }
    if (choice === "denied") {
      try {
        window.sessionStorage.removeItem("makeit4u-session");
      } catch {
        console.warn("[analytics] Temporary session data could not be cleared.");
      }
    }
  };

  if (!ready) return null;

  return (
    <>
      {consent === null ? (
        <aside
          aria-label="Analytics privacy choices"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-xl border border-white/10 bg-[#17171b] p-5 text-sm text-foreground shadow-2xl sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl leading-6 text-muted-foreground">
            Allow privacy-conscious analytics to measure page views and selected
            button clicks? Analytics are off unless you opt in.
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => chooseConsent("denied")}
              className="rounded-md border border-white/15 px-4 py-2 hover:bg-white/5"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => chooseConsent("accepted")}
              className="rounded-md bg-primary px-4 py-2 text-black"
            >
              Allow analytics
            </button>
          </div>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setConsent(null)}
          className="fixed bottom-3 left-3 z-40 rounded-full border border-white/15 bg-[#17171b]/90 px-3 py-2 text-xs text-muted-foreground shadow-lg hover:text-foreground"
        >
          Privacy choices
        </button>
      )}
    </>
  );
}
