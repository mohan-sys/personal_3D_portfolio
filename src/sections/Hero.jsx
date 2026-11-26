import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, TextLink } from "../components/ui";
import { hero } from "../data/profile";
import { prefersReducedMotion } from "../lib/scroll";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero. Opener on black: eyebrow, name, tagline, lede, two text links.
 *
 * Load: copy lines stagger in.
 * Scroll (scrubbed over the hero's own height): copy drifts up and fades.
 */
export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const lines = el.querySelectorAll(".hero-line");
      const copy = el.querySelector(".hero-copy");

      gsap.set(lines, { opacity: 0, y: 28 });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(lines, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.1);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        })
        .to(copy, { yPercent: -12, opacity: 0, duration: 0.55 }, 0);
    },
    { scope: root }
  );

  return (
    <Section id="hero" theme="dark" className="hero" ref={root}>
      <Container className="hero-copy">
        <p className="t-eyebrow hero-eyebrow hero-line">{hero.eyebrow}</p>
        <h1 className="t-display hero-title hero-line">{hero.headline}</h1>
        <p className="t-intro hero-tagline hero-line">{hero.tagline}</p>
        <p className="t-lede hero-desc hero-line">{hero.description}</p>
        <div className="hero-actions hero-line">
          <TextLink href={hero.primary.href}>{hero.primary.label}</TextLink>
          <TextLink href={hero.secondary.href}>{hero.secondary.label}</TextLink>
        </div>
      </Container>

    </Section>
  );
}
