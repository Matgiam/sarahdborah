"use client";

import type Lenis from "lenis";

/**
 * The Lenis instance lives in <SmoothScroll/>, but the mobile menu needs to
 * freeze it. A module-level handle keeps that coordination to two functions
 * instead of a context provider.
 */
let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  // Fallback for reduced-motion visitors, where Lenis never starts.
  document.body.style.overflow = locked ? "hidden" : "";
}
