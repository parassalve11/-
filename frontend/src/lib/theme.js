"use client";

const THEME_STORAGE_KEY = "swasthya.theme";
const THEMES = ["system", "light", "dark"];

// The inline script the document runs before first paint. Reading the stored
// choice here — rather than in React — is what stops a dark-mode user seeing a
// white flash while the bundle loads.
const THEME_BOOTSTRAP_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

function readStoredTheme() {
  if (typeof window === "undefined") return "system";
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.includes(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

// "system" removes the attribute entirely so the stylesheet's
// prefers-color-scheme block takes over again.
function applyTheme(theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", theme);
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // A private window can refuse storage; the theme still applies for this visit.
  }
}

export { THEMES, THEME_BOOTSTRAP_SCRIPT, THEME_STORAGE_KEY, applyTheme, readStoredTheme };
