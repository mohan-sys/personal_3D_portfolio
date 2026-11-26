import { useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { intro, profile, education } from "../data/profile";
import { prefersReducedMotion } from "../lib/scroll";
import "./Intro.css";

gsap.registerPlugin(ScrollTrigger);

/** Split a word into leading punctuation, the word itself, trailing punctuation. */
const PUNCT = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u;

/**
 * Tokenise the paragraph into words (punctuation stays attached), then group
 * the run of words that spells the company name so it can resolve in accent
 * and never break across a line. Returns groups: each is a list of tokens.
 */
function tokenise(text, phrase) {
  const words = text.split(/\s+/).filter(Boolean);
  const target = phrase.split(/\s+/).filter(Boolean);

  let hitAt = -1;
  for (let i = 0; i + target.length <= words.length; i += 1) {
    if (target.every((t, j) => words[i + j].replace(PUNCT, "$2") === t)) {
      hitAt = i;
      break;
    }
  }

  const tokens = words.map((w, i) => {
    const [, lead = "", core = w, trail = ""] = w.match(PUNCT) || [];
    const accent = hitAt >= 0 && i >= hitAt && i < hitAt + target.length;
    return { key: i, lead, core, trail, accent };
  });

  const groups = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (i === hitAt) {
      groups.push({ key: `run-${i}`, nowrap: true, tokens: tokens.slice(i, i + target.length) });
      i += target.length - 1;
    } else {
      groups.push({ key: `w-${i}`, nowrap: false, tokens: [tokens[i]] });
    }
  }
  return groups;
}

function Word({ token }) {
  return (
    <span className="intro-word">
      {token.lead}
      {token.accent ? <span className="intro-accent">{token.core}</span> : token.core}
      {token.trail}
    </span>
  );
}

export default function Intro() {
  const root = useRef(null);
  const copyRef = useRef(null);
  const groups = useMemo(() => tokenise(intro.paragraph, profile.company), []);

  const masters = education[0];
  const facts = [
    { label: "Based in", value: profile.location },
    { label: "Currently", value: `${profile.role} at ${profile.company}` },
    { label: "Education", value: `${masters.degree}, ${masters.grade}` },
  ];

  useGSAP(
    () => {
      const copy = copyRef.current;
      if (!copy) return;
      const words = gsap.utils.toArray(".intro-word", copy);
      if (!words.length) return;

      if (prefersReducedMotion()) {
        words.forEach((w) => w.setAttribute("data-resolved", ""));
        return;
      }

      // One scrubbed timeline. Each word brightens over 0.3 "beats" and the
      // next word starts 0.04 later, so roughly seven words are mid-resolve at
      // once: a soft wave that tracks the reading position.
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          duration: 0.3,
          ease: "none",
          stagger: { each: 0.04 },
          scrollTrigger: {
            trigger: copy,
            start: "top 78%",
            end: "bottom 50%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <Section id="about" theme="light" ref={root}>
      <Container wide>
        <div className="intro-stack">
          <Reveal as="h2" className="t-eyebrow intro-eyebrow">
            {intro.eyebrow}
          </Reveal>

          {/* Full sentence for assistive tech; the animated copy is decorative. */}
          <p className="visually-hidden">{intro.paragraph}</p>

          <p className="intro-copy" ref={copyRef} aria-hidden="true">
            {groups.map((g, gi) => (
              <span key={g.key}>
                {g.nowrap ? (
                  <span className="intro-nowrap">
                    {g.tokens.map((t, ti) => (
                      <span key={t.key}>
                        <Word token={t} />
                        {ti < g.tokens.length - 1 ? " " : null}
                      </span>
                    ))}
                  </span>
                ) : (
                  <Word token={g.tokens[0]} />
                )}
                {gi < groups.length - 1 ? " " : null}
              </span>
            ))}
          </p>
        </div>

        <Reveal as="dl" className="intro-facts" stagger={0.08} y={24}>
          {facts.map((f) => (
            <div className="intro-fact" key={f.label}>
              <dt className="t-label">{f.label}</dt>
              <dd className="t-body">{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
