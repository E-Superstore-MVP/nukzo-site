/**
 * Deep links such as `/#contact` and `/customer/privacy#retention`.
 *
 * The browser resolves the fragment as soon as the HTML arrives, which is before React has
 * rendered the landing page, so the target does not exist yet and the page stays at the top.
 * These helpers run after a frame has been painted so every route lands on its section.
 */

/** The fragment without `#`, decoded so ids with spaces/accents still resolve. */
function hashId() {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw) return "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Scrolls to the section named in the current URL hash.
 *
 * @param {{ smooth?: boolean }} options smooth animates the move (in-page link); a deep link
 *   jumps, because animating a long page on load looks like the page is stuck.
 * @returns {boolean} whether a matching element was found.
 */
export function scrollToHash({ smooth = false } = {}) {
  const id = hashId();
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({
    behavior: smooth ? "smooth" : "instant",
    block: "start",
  });
  return true;
}

/**
 * Scrolls once the freshly rendered page has a laid-out target, and again when web fonts
 * finish loading, because they can move the section after the first jump.
 */
export function scrollToHashWhenReady() {
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash()));
  // Fonts and images that arrive after the first paint grow the page, which moves the section
  // down and can leave the earlier jump clamped short of it — so settle once everything is in.
  document.fonts?.ready.then(() => scrollToHash());
  if (document.readyState === "complete") {
    setTimeout(() => scrollToHash(), 0);
  } else {
    window.addEventListener("load", () => scrollToHash(), { once: true });
  }
  setTimeout(() => scrollToHash(), 600);
}
