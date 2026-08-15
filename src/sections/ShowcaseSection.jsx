import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

function useIsTouchLike() {
  const [touchLike, setTouchLike] = useState(false);
  useEffect(() => {
    const mqCoarse = window.matchMedia("(pointer: coarse)");
    const update = () => setTouchLike(mqCoarse.matches || window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    mqCoarse.addEventListener?.("change", update);
    return () => {
      window.removeEventListener("resize", update);
      mqCoarse.removeEventListener?.("change", update);
    };
  }, []);
  return touchLike;
}

function HoverImageOverlay({ src, alt, description, github, wrapperBg, githubDisabled }) {
  const isTouchLike = useIsTouchLike();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (isTouchLike) setHovered(true);
  }, [isTouchLike]);

  const wrapperStyle = {
    position: "relative",
    overflow: "hidden",
    borderRadius: 16,
    background: wrapperBg || "transparent",
    cursor: "pointer",
  };

  const imgStyle = {
    display: "block",
    width: "100%",
    height: "auto",
    transition: "transform 400ms cubic-bezier(0.25,0.46,0.45,0.94), filter 400ms cubic-bezier(0.25,0.46,0.45,0.94)",
    filter: hovered ? "brightness(0.45) blur(2px)" : "none",
    transform: hovered ? "scale(1.04)" : "scale(1)",
  };

  const overlayStyle = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    background: "linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.35) 45%, rgba(0,0,0,0) 75%)",
    opacity: hovered ? 1 : 0,
    transition: "opacity 350ms cubic-bezier(0.25,0.46,0.45,0.94)",
    pointerEvents: hovered ? "auto" : "none",
    padding: 20,
  };

  const contentStyle = {
    maxWidth: 620,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    alignItems: "center",
    justifyContent: "center",
    transform: hovered ? "translateY(0)" : "translateY(10px)",
    transition: "transform 350ms cubic-bezier(0.25,0.46,0.45,0.94)",
  };

  const descStyle = {
    color: "rgba(255,255,255,.92)",
    fontSize: "1rem",
    lineHeight: 1.5,
    margin: 0,
  };

  const baseBtnStyle = {
    pointerEvents: "auto",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    fontWeight: 700,
    fontSize: "0.95rem",
    lineHeight: 1,
    textDecoration: "none",
    padding: "10px 16px",
    borderRadius: 12,
    backdropFilter: "blur(6px)",
    transition: "transform 150ms ease, background 180ms ease",
  };

  const activeBtnStyle = {
    ...baseBtnStyle,
    color: "#fff",
    background: "rgba(255,255,255,.18)",
    border: "1px solid rgba(255,255,255,.28)",
    cursor: "pointer",
  };

  const disabledBtnStyle = {
    ...baseBtnStyle,
    color: "rgba(255,255,255,.35)",
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.1)",
    cursor: "not-allowed",
    filter: "grayscale(1)",
  };

  const iconSpanStyle = {
    width: 16,
    height: 16,
    display: "inline-block",
    backgroundImage: "url(/images/github.png)",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "contain",
    flexShrink: 0,
  };

  const handleToggle = () => {
    if (isTouchLike) setHovered((h) => !h);
  };

  return (
    <div
      className="image-wrapper"
      style={wrapperStyle}
      onMouseEnter={() => !isTouchLike && setHovered(true)}
      onMouseLeave={() => !isTouchLike && setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => !isTouchLike && setHovered(false)}
      onClick={handleToggle}
      role="button"
      aria-label={`${alt} – ${hovered ? "Hide" : "Show"} details`}
    >
      <img src={src} alt={alt} style={imgStyle} />
      <div className="project-overlay" style={overlayStyle} aria-hidden={!hovered}>
        <div className="overlay-content" style={contentStyle}>
          <p className="overlay-desc" style={descStyle}>{description}</p>
          {githubDisabled ? (
            <span style={disabledBtnStyle} aria-label="GitHub repository not yet public">
              <span style={iconSpanStyle} aria-hidden="true" />
              <span>In Progress</span>
            </span>
          ) : (
            <a
              href={github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`View code for ${alt} on GitHub`}
              style={activeBtnStyle}
              onMouseEnter={() => setHovered(true)}
              onFocus={() => setHovered(true)}
            >
              <span style={iconSpanStyle} aria-hidden="true" />
              <span>View code</span>
            </a>
          )}
          {isTouchLike && (
            <span style={{ color: "rgba(255,255,255,.6)", fontSize: 12 }}>
              Tap image to hide/show details
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: "power3.out" }
    );

    const cards = [featuredRef.current, project2Ref.current, project3Ref.current];
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.1 * index,
          ease: "power4.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase pt-[40px] mt-0">
      <div className="w-full">
        <div className="showcaselayout">
          {/* FEATURED – Multi-Tenant SaaS API Platform (In Progress) */}
          <div ref={featuredRef} className="first-project-wrapper">
            <HoverImageOverlay
              src="/images/project3.png"
              alt="Multi-Tenant SaaS API Platform"
              description="Production-grade multi-tenant SaaS REST API with schema-per-tenant PostgreSQL isolation, JWT + API-key auth, Redis rate limiting, SQS usage tracking, and Kubernetes + Terraform on AWS."
              github="https://github.com/mohan-sys/multi-tenant-saas"
              githubDisabled={false}
            />
            <div className="text-content">
              <h2>Multi-Tenant SaaS API Platform</h2>
              <p className="text-white-50 md:text-xl">
                Java 21 · Spring Boot 3 · PostgreSQL · Redis · AWS · Terraform · Kubernetes
              </p>
            </div>
          </div>

          {/* GRID */}
          <div className="project-list-wrapper overflow-hidden">
            {/* Project 2 – Serverless Incident Management */}
            <div className="project" ref={project2Ref}>
              <HoverImageOverlay
                src="/images/project2.png"
                alt="Serverless Incident Management Platform"
                description="Event-driven serverless incident management system with multi-level escalation, SQS → Lambda → SNS routing, Cognito JWT auth, and a React MTTR/MTTA dashboard on S3 + CloudFront."
                github="https://github.com/mohan-sys/incident-platform"
                wrapperBg="#FFEFDB"
              />
              <h2>Serverless Incident Management Platform (AWS)</h2>
            </div>

            {/* Project 3 – Multiplayer Crossword */}
            <div className="project" ref={project3Ref}>
              <HoverImageOverlay
                src="/images/project1.png"
                alt="Multiplayer Crossword Web-app"
                description="Real-time collaborative crossword game with WebSockets and seamless cross-device play."
                github="https://github.com/mohan-sys/mohans_crossword"
                wrapperBg="#FFE7EB"
              />
              <h2>Multiplayer Crossword Web-app</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
