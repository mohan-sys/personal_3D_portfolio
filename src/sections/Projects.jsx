import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Section, Container, SectionHeader, Button, Chip } from "../components/ui";
import { IconChevronLeft, IconChevronRight, IconClose, IconPlus } from "../components/ui/icons";
import Reveal from "../components/ui/Reveal";
import { projects, sectionCopy } from "../data/profile";

const copy = sectionCopy.projects;
import { lockScroll, prefersReducedMotion } from "../lib/scroll";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const statusTone = (status) =>
  status === "Live demo" ? "success" : status === "Distinction" ? "accent" : undefined;

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* A missing cover degrades to the plain tinted surface instead of a broken glyph. */
const hideOnError = (e) => {
  e.currentTarget.style.visibility = "hidden";
};

/* ------------------------------------------------------------------ */

function ProjectCard({ project, onOpen }) {
  const { cover } = project;
  return (
    <li className="proj-item">
      <button
        type="button"
        className="proj-card"
        style={{ "--proj-tint": cover.tint }}
        aria-haspopup="dialog"
        onClick={(e) => onOpen(project, e.currentTarget)}
      >
        <span className="proj-card-text">
          <span className="t-label proj-card-kicker">{project.kicker}</span>
          <span className="t-title proj-card-name">{project.name}</span>
          <span className="t-body proj-card-tagline">{project.tagline}</span>
        </span>
        <Chip tone={statusTone(project.status)} className="proj-card-status">
          {project.status}
        </Chip>
        <span className="proj-card-media" aria-hidden="true">
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="405px"
            alt=""
            width={1400}
            height={933}
            loading="lazy"
            decoding="async"
            onError={hideOnError}
          />
        </span>
        <span className="proj-card-plus" aria-hidden="true">
          <IconPlus />
        </span>
      </button>
    </li>
  );
}

/* ------------------------------------------------------------------ */

function ProjectModal({ project, closing, onClose }) {
  const [shown, setShown] = useState(false);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const downOutside = useRef(false);
  const titleId = useId();
  const { cover } = project;

  // Force a style pass on the initial (hidden) state, then flip to open
  // so the CSS transition runs on the very first frame.
  useLayoutEffect(() => {
    panelRef.current?.getBoundingClientRect();
    setShown(true);
  }, []);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const nodes = panel.querySelectorAll(FOCUSABLE);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const isOutside = (target) => !panelRef.current?.contains(target);
  const onPointerDown = (e) => {
    downOutside.current = isOutside(e.target);
  };
  const onClick = (e) => {
    if (downOutside.current && isOutside(e.target)) onClose();
    downOutside.current = false;
  };

  const cls = `proj-modal ${shown && !closing ? "is-open" : ""} ${closing ? "is-closing" : ""}`;

  return createPortal(
    <div className={cls} onPointerDown={onPointerDown} onClick={onClick}>
      <div className="proj-modal-overlay" aria-hidden="true" />
      <div
        ref={panelRef}
        className="proj-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-theme="light"
        data-lenis-prevent=""
        tabIndex={-1}
      >
        <div className="proj-modal-closebar">
          <button
            ref={closeRef}
            type="button"
            className="btn-round proj-modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <IconClose />
          </button>
        </div>

        <div className="proj-modal-cover" style={{ background: cover.tint }}>
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(max-width: 734px) 100vw, 920px"
            alt={cover.alt}
            width={1400}
            height={933}
            decoding="async"
            onError={hideOnError}
          />
        </div>

        <div className="proj-modal-body">
          <p className="t-label">{project.kicker}</p>
          <h3 id={titleId} className="t-headline-sm proj-modal-name">
            {project.name}
          </h3>
          <div className="proj-modal-chips">
            <Chip tone={statusTone(project.status)}>{project.status}</Chip>
            <Chip>{project.period}</Chip>
          </div>
          <p className="t-lede proj-modal-tagline">{project.tagline}</p>
          <p className="t-body proj-modal-desc">{project.description}</p>

          <p className="t-label proj-modal-label">Highlights</p>
          <ul className="proj-modal-list t-body">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <p className="t-label proj-modal-label">Stack</p>
          <div className="proj-modal-stack">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          <div className="proj-modal-actions">
            {project.links.map((l, i) => (
              <Button key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"}>
                {l.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ------------------------------------------------------------------ */

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const [active, setActive] = useState(null);
  const [closing, setClosing] = useState(false);
  const openerRef = useRef(null);
  const closeTimer = useRef(0);
  const closingRef = useRef(false);

  // Cards rise in one after another as the gallery enters the viewport.
  useGSAP(
    () => {
      const items = gsap.utils.toArray(".proj-item");
      if (!items.length) return;
      if (prefersReducedMotion()) {
        gsap.set(items, { clearProps: "all" });
        return;
      }
      gsap.set(items, { opacity: 0, y: 32 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.08,
        overwrite: "auto",
        scrollTrigger: { trigger: trackRef.current, start: "top 85%", once: true },
        onComplete: () => gsap.set(items, { clearProps: "transform" }),
      });
    },
    { scope: sectionRef }
  );

  // Paddle state follows the track's scroll position.
  const syncPaddles = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    syncPaddles();
    el.addEventListener("scroll", syncPaddles, { passive: true });
    const ro = new ResizeObserver(syncPaddles);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", syncPaddles);
      ro.disconnect();
    };
  }, [syncPaddles]);

  const page = (dir) => {
    const el = trackRef.current;
    const first = el?.firstElementChild;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    const step = first.getBoundingClientRect().width + gap;
    el.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  // Modal open / close. Focus returns to the card that opened it.
  const open = (project, el) => {
    window.clearTimeout(closeTimer.current);
    closingRef.current = false;
    openerRef.current = el;
    setClosing(false);
    setActive(project);
  };

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const ms = prefersReducedMotion() ? 0 : 320;
    closeTimer.current = window.setTimeout(() => {
      closingRef.current = false;
      setActive(null);
      setClosing(false);
    }, ms);
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    lockScroll(true);
    return () => {
      lockScroll(false);
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [active]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <Section id="work" theme="light" ref={sectionRef}>
      <Container>
        <Reveal>
          <SectionHeader eyebrow={copy.eyebrow} headline={copy.headline} lede={copy.lede} />
        </Reveal>
      </Container>

      <div className="proj-gallery">
        <ul
          ref={trackRef}
          className="proj-track hide-scrollbar"
          data-scroll-x=""
          aria-label="Project gallery"
        >
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={open} />
          ))}
        </ul>

        <Container>
          <Reveal className="proj-paddles" delay={0.2}>
            <button
              type="button"
              className="btn-round"
              aria-label="Previous project"
              disabled={atStart}
              onClick={() => page(-1)}
            >
              <IconChevronLeft />
            </button>
            <button
              type="button"
              className="btn-round"
              aria-label="Next project"
              disabled={atEnd}
              onClick={() => page(1)}
            >
              <IconChevronRight />
            </button>
          </Reveal>
        </Container>
      </div>

      {active ? (
        <ProjectModal key={active.id} project={active} closing={closing} onClose={close} />
      ) : null}
    </Section>
  );
}
