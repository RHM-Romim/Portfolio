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
 * Locks body scroll without causing a horizontal scrollbar-removal layout jump on Windows/Linux.
 * Returns a clean restore function.
 */
export function lockBodyScroll(): () => void {
  const docEl = document.documentElement;
  const body = document.body;
  const scrollbarWidth = window.innerWidth - docEl.clientWidth;
  const prevOverflow = body.style.overflow;
  const prevPaddingRight = body.style.paddingRight;

  body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${scrollbarWidth}px`;
  }

  return () => {
    body.style.overflow = prevOverflow;
    body.style.paddingRight = prevPaddingRight;
  };
}
