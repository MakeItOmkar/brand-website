export const themeStorageKey = "makeit4u-theme";

export const themes = ["light", "dark", "system"] as const;

export type Theme = (typeof themes)[number];
export type ResolvedTheme = Exclude<Theme, "system">;

export const themeScript = `
(() => {
  try {
    const key = "${themeStorageKey}";
    const stored = localStorage.getItem(key);
    const setting = stored === "light" || stored === "dark" || stored === "system"
      ? stored
      : "system";
    const resolved = setting === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : setting;
    const root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;
  } catch (_) {}
})();`;
