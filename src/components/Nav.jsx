import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { navLinks, profile } from "../data/profile";
import { scrollToTarget, lockScroll } from "../lib/scroll";
import { IconGitHub, IconLinkedIn, IconMail } from "./ui/icons";
import "./Nav.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Apple-style glass navigation bar.
 * - 48px tall, frosted, adapts its tint to the section beneath it
 *   (sections declare data-theme="light" | "alt" | "dark").
 * - Collapses into a full-screen menu on small screens.
 */
export default function Nav() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray("main > [data-theme], footer[data-theme]");
    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 48px",
        end: "bottom 48px",
        onToggle: (self) => {
          if (self.isActive) setTheme(sec.dataset.theme === "dark" ? "dark" : "light");
        },
      });
    });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setScrolled(self.scroll() > 8),
    });
  }, []);

  // Lock the page while the mobile menu is open; close on Escape / resize.
  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 834px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    // let the menu start closing before the page moves
    window.setTimeout(() => scrollToTarget(href), open ? 120 : 0);
  };

  return (
    <header
      ref={headerRef}
      data-theme={theme}
      className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
    >
      <div className="nav-inner">
        <a href="#top" className="nav-brand" onClick={(e) => go(e, "#top")}>
          {profile.name}
        </a>

        <nav className="nav-links" aria-label="Primary">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)}>
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href={profile.links.github} className="nav-icon" target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <IconGitHub width={16} height={16} />
          </a>
          <a href={profile.links.linkedin} className="nav-icon" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <IconLinkedIn width={16} height={16} />
          </a>
          <a href="#contact" className="nav-cta" onClick={(e) => go(e, "#contact")}>
            Contact
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="nav-mobile" aria-hidden={!open}>
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.href} style={{ "--i": i }}>
              <a href={l.href} onClick={(e) => go(e, l.href)} tabIndex={open ? 0 : -1}>
                {l.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-mobile-foot" style={{ "--i": navLinks.length }}>
          <a href={profile.links.github} target="_blank" rel="noreferrer noopener" tabIndex={open ? 0 : -1}>
            <IconGitHub /> GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener" tabIndex={open ? 0 : -1}>
            <IconLinkedIn /> LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            <IconMail /> Email
          </a>
        </div>
      </div>
    </header>
  );
}
