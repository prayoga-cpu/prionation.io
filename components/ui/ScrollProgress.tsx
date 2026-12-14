/**
 * ScrollProgress, thin accent bar fixed at the top of the viewport.
 * Fills as the user scrolls down the page. Pure CSS (scroll-driven animation,
 * see .pn-scroll-progress in globals.css): no scroll listener, no JS per frame.
 */
export function ScrollProgress() {
  return (
    <div
      className="pn-scroll-progress fixed top-0 left-0 right-0 h-[2px] z-[200] bg-accent"
      aria-hidden="true"
    />
  );
}
