import { useState } from "react";
import TitleHeader from "../components/TitleHeader";
import { SKILL_TABS, SKILL_ICONS } from "../constants";

const SkillPill = ({ name }) => {
  const src = SKILL_ICONS[name];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 md:px-4 md:py-3 transition-colors duration-200 hover:bg-white/10"
      title={name}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          className="h-5 w-5 md:h-6 md:w-6 object-contain shrink-0"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="h-5 w-5 md:h-6 md:w-6 shrink-0 flex items-center justify-center rounded-sm bg-white/10 text-[9px] font-bold text-white/60 uppercase leading-none text-center">
          {name.slice(0, 2)}
        </span>
      )}
      <span className="text-sm md:text-base text-white/90 leading-tight">{name}</span>
    </div>
  );
};

const Card = ({ children }) => (
  <div className="relative rounded-xl border border-white/10 bg-white/5 backdrop-blur p-6 md:p-8 shadow-lg transition-transform duration-200 hover:scale-[1.01]">
    {children}
  </div>
);

const TechStack = () => (
  <section id="skills" className="flex-center section-padding xl:px-0">
    <div className="w-full h-full md:px-20 px-5">
      <TitleHeader
        title="How I Can Contribute & My Key Skills"
        sub="🤝 What I Bring to the Table"
      />
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {SKILL_TABS.map((section) => (
          <Card key={section.key}>
            <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
              {section.items.map((name) => (
                <SkillPill key={`${section.key}-${name}`} name={name} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
