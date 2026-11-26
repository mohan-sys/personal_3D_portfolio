import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, Chip } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { experience, sectionCopy } from "../data/profile";
import { scrollToTarget, getLenis, prefersReducedMotion } from "../lib/scroll";
import "./Experience.css";

gsap.registerPlugin(ScrollTrigger);

const copy = sectionCopy.experience;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function navHeight() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  return parseInt(v, 10) || 48;
}

function RoleCard({ item, id }) {
  return (
    <article className="card-raised xp-card" id={id} aria-labelledby={`${id}-title`}>
      <div className="xp-top">
        <div className="xp-brand">
          {item.logo ? (
            <img src={item.logo} alt="" height={32} loading="lazy" decoding="async" className="xp-logo" />
          ) : (
            <span className="xp-monogram" aria-hidden="true">
              {item.monogram}
            </span>
          )}
          <h3 className="t-title xp-company" id={`${id}-title`}>
            {item.company}
          </h3>
        </div>
        <p className="t-body-sm xp-period">{item.period}</p>
      </div>

      <div className="xp-role-row">
        <p className="t-lede xp-role">{item.role}</p>
        {item.current ? <Chip tone="accent">Now</Chip> : null}
      </div>
      <p className="t-caption xp-location">{item.location}</p>

      <p className="t-body xp-summary">{item.summary}</p>

      <ul className="xp-bullets">
        {item.bullets.map((b) => (
          <li key={b} className="t-body-sm">
            <span className="xp-bullet-text">{b}</span>
          </li>
        ))}
      </ul>

      <div className="xp-tags">
        {item.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
    </article>
  );
}

export default function Experience() {
  const root = useRef(null);
  const indexRef = useRef(null);
  const [active, setActive] = useState(0);
  const [marker, setMarker] = useState({ y: 0, h: 44 });

  const ids = experience.map((e) => `experience-${slug(e.company)}`);

  // Which role card is crossing the viewport centre drives the index.
  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".xp-card", root.current);
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    },
    { scope: root }
  );

  // Slide the rail marker to the active index item. Re-measure once web
  // fonts settle, since the item heights depend on them.
  useEffect(() => {
    const wrap = indexRef.current;
    if (!wrap) return undefined;
    const measure = () => {
      const li = wrap.querySelectorAll(".xp-index-item")[active];
      if (!li) return;
      setMarker({ y: li.offsetTop, h: li.offsetHeight });
    };
    measure();
    document.fonts?.ready?.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const jump = (i) => {
    const el = document.getElementById(ids[i]);
    if (!el) return;
    // Lenis already honours the card's scroll-margin-top (nav + 40px), so
    // no extra offset is passed; the no-Lenis path applies it by hand.
    if (getLenis()) {
      scrollToTarget(el, { offset: 0 });
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - (navHeight() + 40);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <Section id="experience" theme="alt" ref={root}>
      <Container wide>
        <div className="xp-grid">
          <aside className="xp-aside">
            <Reveal stagger={0.08} className="xp-header">
              <p className="t-eyebrow mb-3">{copy.eyebrow}</p>
              <h2 className="t-headline">{copy.headline}</h2>
              <p className="t-lede mt-5">{copy.lede}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="xp-index" ref={indexRef}>
                <span
                  className="xp-index-marker"
                  aria-hidden="true"
                  style={{ transform: `translateY(${marker.y}px)`, height: `${marker.h}px` }}
                />
                <ol className="xp-index-list" aria-label="Roles">
                  {experience.map((item, i) => (
                    <li key={item.company} className={`xp-index-item ${i === active ? "is-active" : ""}`}>
                      <button
                        type="button"
                        className="xp-index-btn"
                        onClick={() => jump(i)}
                        aria-current={i === active ? "true" : undefined}
                      >
                        <span className="t-body xp-index-name">{item.company}</span>
                        <span className="t-caption xp-index-meta">{item.period}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </aside>

          <div className="xp-main">
            <div className="xp-list">
              {experience.map((item, i) => (
                <Reveal key={item.company} y={40}>
                  <RoleCard item={item} id={ids[i]} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
