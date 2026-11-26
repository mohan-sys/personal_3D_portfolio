import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, SectionHeader } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { skillGroups, skillIcons, sectionCopy } from "../data/profile";

const copy = sectionCopy.skills;
import { prefersReducedMotion } from "../lib/scroll";
import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);


function SkillChip({ name }) {
  const src = skillIcons[name];
  const [failed, setFailed] = useState(false);
  const showIcon = Boolean(src) && !failed;

  return (
    <li className="skills-chip">
      {showIcon ? (
        <img
          className="skills-icon"
          src={src}
          alt=""
          width={18}
          height={18}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : null}
      <span>{name}</span>
    </li>
  );
}

export default function Skills() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray(".skills-row", ref.current);
      if (!rows.length || prefersReducedMotion()) return;

      gsap.set(rows, { opacity: 0, y: 24 });

      const reveal = (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.06,
          overwrite: "auto",
          onComplete: () => gsap.set(batch, { clearProps: "transform" }),
        });

      // Rows that arrive together stagger in; rows further down wait their turn.
      ScrollTrigger.batch(rows, {
        start: "top 92%",
        once: true,
        onEnter: reveal,
        onEnterBack: reveal,
      });
    },
    { scope: ref }
  );

  return (
    <Section id="skills" theme="dark" ref={ref}>
      <Container>
        <Reveal>
          <SectionHeader eyebrow={copy.eyebrow} headline={copy.headline} lede={copy.lede} />
        </Reveal>

        <dl className="skills-table">
          {skillGroups.map((group) => (
            <div className="skills-row" key={group.key}>
              <dt className="skills-label">{group.label}</dt>
              <dd className="skills-items">
                <ul className="skills-chips">
                  {group.items.map((item) => (
                    <SkillChip key={item} name={item} />
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <p className="t-caption skills-note">Logos are trademarks of their respective owners.</p>
      </Container>
    </Section>
  );
}
