const preloaded = new Set<string>();

/** Preloads and decodes an image ahead of click so lightbox opening & slide changes never flash or jump. */
export function preloadImage(src?: string) {
  if (typeof window === "undefined" || !src || preloaded.has(src)) return;
  preloaded.add(src);
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
  if (typeof img.decode === "function") {
    img.decode().catch(() => {});
  }
}

/**
 * Locks scrolling on `<html>` (the real scroll container since `html` sets `overflow-x: hidden`)
 * and compensates its exact scrollbar width so `main` stays locked with 0.0px horizontal shift.
 */
export function lockBodyScroll(): () => void {
  const docEl = document.documentElement;
  const scrollbarWidth = window.innerWidth - docEl.clientWidth;
  const prevOverflowY = docEl.style.overflowY;
  const prevPaddingRight = docEl.style.paddingRight;

  docEl.style.overflowY = "hidden";
  if (scrollbarWidth > 0) {
    docEl.style.paddingRight = `${scrollbarWidth}px`;
  }

  return () => {
    docEl.style.overflowY = prevOverflowY;
    docEl.style.paddingRight = prevPaddingRight;
  };
}
