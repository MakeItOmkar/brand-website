"use client";

export function AnalyticsPreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("analytics-preferences"))}
      className="w-fit text-base font-medium leading-6 text-muted-foreground transition-colors hover:text-primary"
    >
      Analytics preferences
    </button>
  );
}
