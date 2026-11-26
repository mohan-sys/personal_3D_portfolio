import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade-and-rise reveal when the element scrolls into view.
 *
 * <Reveal>…</Reveal>                     one element
 * <Reveal stagger={0.08}>…children…</Reveal>  stagger direct children
 *
 * Props: as, delay (s), y (px), stagger (s), start (ScrollTrigger start),
 * once (default true), className.
 */
export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  y = 28,
  stagger,
  start = "top 88%",
  once = true,
  duration = 1,
  ...rest
}) {
  const Tag = as;
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger != null ? Array.from(el.children) : [el];
      if (!targets.length) return;

      if (prefersReducedMotion()) {
        gsap.set(targets, { clearProps: "all" });
        return;
      }

      gsap.set(targets, { opacity: 0, y });

      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        stagger: stagger ?? 0,
        overwrite: "auto",
        scrollTrigger: { trigger: el, start, once, toggleActions: "play none none none" },
        onComplete: () => gsap.set(targets, { clearProps: "transform" }),
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <Tag ref={ref} data-reveal="" className={className} {...rest}>
      {children}
    </Tag>
  );
}
