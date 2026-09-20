export const themeStorageKey = "makeit4u-theme";

export const themes = ["dark"] as const;

export type Theme = (typeof themes)[number];
export type ResolvedTheme = Theme;

export const themeScript = `
(() => {
  try {
    const root = document.documentElement;
    root.classList.add("dark");
    root.dataset.theme = "dark";
    root.style.colorScheme = "dark";
  } catch (_) {}
})();`;
