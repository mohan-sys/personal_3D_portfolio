import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
let locks = 0;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Starts Lenis smooth scrolling and keeps GSAP ScrollTrigger in sync.
 * Native scrolling is kept on touch devices (Lenis default), so mobile
 * stays buttery and accessible.
 */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis;

  lenis = new Lenis({
    lerp: 0.09,
    duration: 1.25,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    anchors: false,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function getLenis() {
  return lenis;
}

function navOffset() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  return -(parseInt(v, 10) || 48);
}

/** Smoothly scroll to a selector or element, accounting for the fixed nav. */
export function scrollToTarget(target, options = {}) {
  if (target === "#top" || target === 0) {
    if (lenis) lenis.scrollTo(0, { duration: 1.4, ...options });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset: navOffset(), duration: 1.4, ...options });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + navOffset();
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Lock page scrolling (menus, modals). Re-entrant. */
export function lockScroll(lock) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  const shouldLock = locks > 0;
  if (lenis) {
    if (shouldLock) lenis.stop();
    else lenis.start();
  }
  document.documentElement.classList.toggle("scroll-locked", shouldLock);
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
