import { scrollToTarget } from "../../lib/scroll";

/**
 * Page section with an Apple-style surface. `theme` is one of
 * "light" | "alt" | "dark" and drives both colours and the nav tint.
 */
export function Section({ id, theme = "light", className = "", tight = false, children, ...rest }) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={`${tight ? "section-tight" : "section"} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}

export function Container({ wide = false, className = "", children, ...rest }) {
  return (
    <div className={`${wide ? "container-wide" : "container"} ${className}`} {...rest}>
      {children}
    </div>
  );
}

/** Eyebrow + headline + optional lede, the standard section opener. */
export function SectionHeader({ eyebrow, headline, lede, align = "left", className = "", as: Tag = "h2" }) {
  const Heading = Tag;
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-[720px] ${alignCls} ${className}`}>
      {eyebrow ? <p className="t-eyebrow mb-3">{eyebrow}</p> : null}
      <Heading className="t-headline">{headline}</Heading>
      {lede ? <p className="t-lede mt-5 max-w-[640px]">{lede}</p> : null}
    </div>
  );
}

/** "Learn more ›" style link. Handles in-page anchors through Lenis. */
export function TextLink({ href, children, className = "", external, ...rest }) {
  const isAnchor = href?.startsWith("#");
  const onClick = (e) => {
    if (isAnchor) {
      e.preventDefault();
      scrollToTarget(href);
    }
    rest.onClick?.(e);
  };
  const ext = external || (!isAnchor && /^https?:/.test(href || ""));
  return (
    <a
      href={href}
      className={`link ${className}`}
      onClick={onClick}
      {...(ext ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...rest}
    >
      <span>{children}</span>
      <span className="chev" aria-hidden="true" />
    </a>
  );
}

/** Pill button. variant: primary | secondary | ink | glass. size: md | sm */
export function Button({ href, variant = "primary", size = "md", className = "", children, ...rest }) {
  const cls = `btn btn-${variant} btn-${size} ${className}`;
  if (href) {
    const isAnchor = href.startsWith("#");
    const ext = !isAnchor && /^https?:/.test(href);
    const onClick = (e) => {
      if (isAnchor) {
        e.preventDefault();
        scrollToTarget(href);
      }
      rest.onClick?.(e);
    };
    return (
      <a href={href} className={cls} onClick={onClick} {...(ext ? { target: "_blank", rel: "noreferrer noopener" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

export function Chip({ tone, className = "", children }) {
  const toneCls = tone === "accent" ? "chip-accent" : tone === "success" ? "chip-success" : "";
  return <span className={`chip ${toneCls} ${className}`}>{children}</span>;
}
