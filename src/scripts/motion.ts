// Single place where GSAP plugins are registered and Lenis is created.
// Import { gsap, ScrollTrigger, ... , lenis, reducedMotion } from here, never from 'gsap' directly,
// so every feature shares one ticker and one smooth-scroll instance.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, MorphSVGPlugin, SplitText, Flip);

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Respect users who asked the OS for less motion: native scroll, no smoothing.
export const lenis: Lenis | null = reducedMotion ? null : new Lenis({ anchors: true });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, MorphSVGPlugin, SplitText, Flip };
