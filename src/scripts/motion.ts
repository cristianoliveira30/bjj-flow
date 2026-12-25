// Single place where the shared GSAP plugins are registered and Lenis is created.
// Import { gsap, ScrollTrigger, ... , lenis, reducedMotion } from here, never from 'gsap' directly,
// so every feature shares one ticker and one smooth-scroll instance.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, Flip);

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Respect users who asked the OS for less motion: native scroll, no smoothing.
export const lenis: Lenis | null = reducedMotion ? null : new Lenis({ anchors: true });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  // after a stall (over 0.12s) an animation goes on from where it was, instead of jumping ahead
  gsap.ticker.lagSmoothing(120, 33);
}

export { gsap, ScrollTrigger, DrawSVGPlugin, SplitText, Flip };
