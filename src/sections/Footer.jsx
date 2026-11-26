import { Container } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { navLinks, profile } from "../data/profile";
import { scrollToTarget } from "../lib/scroll";
import "./Footer.css";

const elsewhere = [
  { name: "GitHub", href: profile.links.github, external: true },
  { name: "LinkedIn", href: profile.links.linkedin, external: true },
  { name: "Email", href: `mailto:${profile.email}` },
];

/**
 * Site footer. Renders <footer data-theme="alt"> (not a Section) so the nav
 * still reads its surface. One identity block, two link columns, legal line.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  const go = (e, href) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer id="footer" data-theme="alt" className="footer">
      <Container>
        <Reveal className="footer-inner" y={16} duration={0.9}>
          <div className="footer-top">
            <div className="footer-id">
              <p className="t-body footer-name">{profile.name}</p>
              <p className="t-caption footer-role">
                {profile.role} · {profile.location}
              </p>
            </div>

            <nav className="footer-nav" aria-label="Footer">
              <div className="footer-col">
                <p className="t-caption footer-heading" id="footer-site">
                  Site
                </p>
                <ul className="footer-list" aria-labelledby="footer-site">
                  {navLinks.map((l) => (
                    <li key={l.href}>
                      <a className="t-caption footer-link" href={l.href} onClick={(e) => go(e, l.href)}>
                        {l.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-col">
                <p className="t-caption footer-heading" id="footer-elsewhere">
                  Elsewhere
                </p>
                <ul className="footer-list" aria-labelledby="footer-elsewhere">
                  {elsewhere.map((l) => (
                    <li key={l.name}>
                      <a
                        className="t-caption footer-link"
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                      >
                        {l.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <hr className="rule footer-rule" />

          <div className="footer-bottom">
            <p className="t-caption footer-legal">
              Copyright © {year} <span className="footer-nowrap">{profile.name}.</span>{" "}
              <span className="footer-nowrap">All rights reserved.</span>
            </p>
            <p className="t-caption footer-legal">Built with React, GSAP and Lenis.</p>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}
