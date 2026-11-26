import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, SectionHeader } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { stats, sectionCopy } from "../data/profile";

const copy = sectionCopy.numbers;
import { prefersReducedMotion } from "../lib/scroll";
import "./Numbers.css";

gsap.registerPlugin(ScrollTrigger);

const STAGGER = 0.08;
const REVEAL_Y = 32;

const format = (n, suffix) => `${Math.round(n)}${suffix}`;

/* Non-breaking space keeps "after hours." together so the lede never
   orphans a single word on its last line (same copy, same characters). */
const LEDE = "Results from internships, production pipelines and the systems I build after hours.";

/**
 * "By the numbers": a dark bento grid of production results.
 *
 * Each tile reveals (fade and rise) and counts up from zero on the same
 * ScrollTrigger, batched so tiles that enter together stagger as a row and
 * a tile never sits visible at "0" waiting for a second trigger. The final
 * figure is rendered in markup so nothing depends on JS or motion.
 */
export default function Numbers() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const tiles = gsap.utils.toArray(".num-tile");
      if (!tiles.length || prefersReducedMotion()) return;

      tiles.forEach((tile) => {
        const el = tile.querySelector("[data-value]");
        if (el) el.textContent = format(0, el.dataset.suffix || "");
      });
      gsap.set(tiles, { opacity: 0, y: REVEAL_Y });

      ScrollTrigger.batch(tiles, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: STAGGER,
            overwrite: "auto",
            onComplete: () => gsap.set(batch, { clearProps: "transform" }),
          });

          batch.forEach((tile, i) => {
            const el = tile.querySelector("[data-value]");
            if (!el) return;
            const value = Number(el.dataset.value) || 0;
            const suffix = el.dataset.suffix || "";
            const counter = { v: 0 };
            gsap.to(counter, {
              v: value,
              duration: 1.6,
              ease: "power3.out",
              snap: { v: 1 },
              delay: i * STAGGER,
              onUpdate: () => {
                el.textContent = format(counter.v, suffix);
              },
              onComplete: () => {
                el.textContent = format(value, suffix);
              },
            });
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <Section id="numbers" theme="dark" ref={ref}>
      <Container>
        <Reveal>
          <SectionHeader eyebrow={copy.eyebrow} headline={copy.headline} lede={copy.lede} />
        </Reveal>
      </Container>

      <Container wide>
        <ul className="num-grid">
          {stats.map((stat, i) => {
            const text = `${stat.value}${stat.suffix}`;
            const gradient = i % 2 === 0 ? "t-gradient-cool" : "num-warm";
            return (
              <li key={stat.label} className={`num-tile${stat.size === "lg" ? " num-tile--lg" : ""}`}>
                <p className="num-figure">
                  <span className="visually-hidden">{text}</span>
                  <span className={gradient} aria-hidden="true" data-value={stat.value} data-suffix={stat.suffix}>
                    {text}
                  </span>
                </p>
                <div className="num-copy">
                  <p className="num-label t-title">{stat.label}</p>
                  <p className="num-detail t-body">{stat.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
