import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, SectionHeader, Chip } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { education, certifications, achievements, sectionCopy } from "../data/profile";
import { prefersReducedMotion } from "../lib/scroll";
import "./Education.css";

gsap.registerPlugin(ScrollTrigger);

const copy = {
  ...sectionCopy.education,
  modules: "Modules",
  achievement: "Achievement",
};

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const word = (n) => WORDS[n] ?? String(n);

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Logos ship without alpha, so each sits on a white plate that hides the box. */
function Plate({ src, size = "lg", width, height }) {
  return (
    <span className={`edu-plate edu-plate--${size}`} aria-hidden="true">
      <img src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />
    </span>
  );
}

function DegreeCard({ item }) {
  const id = `education-${slug(item.school)}`;
  const wide = item.logo.includes("strathclyde");
  return (
    <li className="card edu-degree">
      <article aria-labelledby={`${id}-title`}>
        <Plate src={item.logo} width={wide ? 88 : 44} height={44} />

        <h3 className="t-title edu-school" id={`${id}-title`}>
          {item.school}
        </h3>
        {item.subtitle ? <p className="t-body-sm edu-subtitle">{item.subtitle}</p> : null}

        <div className="edu-degree-row">
          <p className="t-lede edu-degree-name">{item.degree}</p>
          <Chip tone="accent">{item.grade}</Chip>
        </div>
        <p className="t-caption edu-meta">
          <span className="edu-nowrap">{item.period}</span> · {item.location}
        </p>

        <p className="t-label edu-modules-label">{copy.modules}</p>
        <ul className="edu-modules">
          {item.modules.map((m) => (
            <li key={m} className="t-body-sm">
              {m}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

function CertTile({ item }) {
  const earned = item.status === "earned";
  return (
    <li className="card edu-cert">
      <div className="edu-cert-top">
        <Plate src={item.logo} size="sm" width={28} height={28} />
        <Chip tone={earned ? "success" : undefined}>{earned ? "Earned" : "In progress"}</Chip>
      </div>
      <div className="edu-cert-copy">
        <p className="t-body edu-cert-name">{item.name}</p>
        <p className="t-caption edu-cert-code">
          {item.issuer} · <span className="edu-nowrap">{item.code}</span>
        </p>
      </div>
    </li>
  );
}

/**
 * Education: two degree cards, a row of certification tiles and one wide
 * achievement card, all on the white surface. Groups rise in with a stagger;
 * inside each degree card the module list cascades in a beat later.
 */
export default function Education() {
  const root = useRef(null);
  const achievement = achievements[0];

  const earned = certifications.filter((c) => c.status === "earned").length;
  const underway = certifications.length - earned;
  const certLede = [earned ? `${word(earned)} earned.` : null, underway ? `${word(underway)} in progress.` : null]
    .filter(Boolean)
    .join(" ");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const lists = gsap.utils.toArray(".edu-modules", root.current);
      lists.forEach((list) => {
        const items = Array.from(list.children);
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 10 });
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.3,
          ease: "power3.out",
          stagger: 0.05,
          overwrite: "auto",
          scrollTrigger: { trigger: list, start: "top 92%", once: true },
          onComplete: () => gsap.set(items, { clearProps: "transform" }),
        });
      });
    },
    { scope: root }
  );

  return (
    <Section id="education" theme="light" ref={root}>
      <Container>
        <Reveal>
          <SectionHeader eyebrow={copy.eyebrow} headline={copy.headline} lede={copy.lede} />
        </Reveal>
      </Container>

      <Container wide>
        <Reveal as="ul" className="edu-degrees" stagger={0.1} y={36}>
          {education.map((item) => (
            <DegreeCard key={item.school} item={item} />
          ))}
        </Reveal>
      </Container>

      <Container>
        <Reveal className="edu-sub">
          <h3 className="t-headline-sm">{copy.certifications}</h3>
          {certLede ? <p className="t-lede">{certLede}</p> : null}
        </Reveal>
      </Container>

      <Container wide>
        <Reveal as="ul" className="edu-certs" stagger={0.08} y={28}>
          {certifications.map((item) => (
            <CertTile key={item.code} item={item} />
          ))}
        </Reveal>

        {achievement ? (
          <Reveal y={36}>
            <article className="card edu-achievement" aria-labelledby="education-achievement-title">
              <div className="edu-ach-main">
                <p className="t-label">{copy.achievement}</p>
                <h3 className="t-title edu-ach-title" id="education-achievement-title">
                  {achievement.title}
                </h3>
                <p className="t-lede edu-ach-result">{achievement.result}</p>
                <p className="t-caption edu-ach-period">{achievement.period}</p>
              </div>
              <p className="t-body edu-ach-detail">{achievement.detail}</p>
            </article>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
