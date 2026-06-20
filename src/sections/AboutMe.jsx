import React from 'react';

const AboutMe = ({ sectionRef }) => {
  return (
    <section
      id="aboutme"
      ref={sectionRef}
      className="relative md:px-20 px-5 py-16 bg-black"
    >
      <div className="w-full max-w-none">
        <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-white">About Me</h2>

        <p className="about-text text-white/80 md:text-xl leading-relaxed mb-6">
          Hi, I'm Mohan Raj Loganathan, a Backend and Cloud Engineer with production experience delivering
          serverless AWS platforms, ETL pipelines, and enterprise software in{" "}
          <span className="font-semibold">Java, Spring Boot, and Python</span>. I hold an{" "}
          <span className="font-semibold">MSc in Advanced Computer Science with Distinction</span> from the
          University of Strathclyde and I'm currently seeking{" "}
          <span className="font-semibold">backend and cloud engineering roles</span>.
        </p>

        <p className="about-text text-white/80 md:text-xl leading-relaxed mb-8">
          I'm focused on <span className="font-semibold">cloud-native application development</span> and
          scalable system design, covering event-driven architectures, serverless patterns, and CI/CD automation
          across <span className="font-semibold">AWS and GCP</span>. I hold the{" "}
          <span className="font-semibold">AWS Certified Developer Associate (DVA-C02)</span> certification and
          I'm also a daily user of AI-assisted development tools, with the Terraform Associate and AWS
          Solutions Architect Associate certifications in progress.
        </p>

        <div className="flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 bg-[#1a1a2e] border border-[#FF9900]/40 rounded-full px-4 py-2">
            <img
              src="/images/logos/aws.png"
              alt="AWS"
              className="w-5 h-5 object-contain"
            />
            <span className="text-[#FF9900] text-sm font-semibold tracking-wide">
              AWS Certified Developer Associate
            </span>
            <span className="text-white/40 text-xs font-mono">DVA-C02</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
