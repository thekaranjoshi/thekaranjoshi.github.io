const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a file in /public so it also works when hosted under a sub-path. */
export const asset = (path: string) => `${basePath}${path}`;

/** Flip the theme, with a circular reveal where the View Transitions API exists. */
export function toggleTheme(x = window.innerWidth - 40, y = 40) {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the theme still applies for this visit */
    }
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
  } else {
    root.style.setProperty("--tx", `${x}px`);
    root.style.setProperty("--ty", `${y}px`);
    document.startViewTransition(apply);
  }
  return next;
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(null, "", `#${id}`);
};
