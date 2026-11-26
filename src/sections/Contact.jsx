import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Section, Container, Button } from "../components/ui";
import Reveal from "../components/ui/Reveal";
import { IconArrowUpRight, IconGitHub, IconLinkedIn, IconMail } from "../components/ui/icons";
import { contact, profile } from "../data/profile";
import "./Contact.css";

const copy = {
  note: `Based in ${profile.location}. Open to data platform and backend engineering conversations.`,
  sent: "Thanks. I'll reply within a day or two.",
  failed: "Something went wrong. Email me directly at",
};

const mailto = `mailto:${profile.email}`;
const handle = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const channels = [
  { key: "email", label: "Email", sub: profile.email, href: mailto, icon: IconMail, external: false },
  { key: "linkedin", label: "LinkedIn", sub: handle(profile.links.linkedin), href: profile.links.linkedin, icon: IconLinkedIn, external: true },
  { key: "github", label: "GitHub", sub: handle(profile.links.github), href: profile.links.github, icon: IconGitHub, external: true },
];

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
  timeZoneName: "short",
});

/** "12:28 GMT" / "12:28 BST". Chromium spells the zone "GMT+0" or "GMT+1", so normalise it. */
function glasgowTime() {
  const parts = timeFmt.formatToParts(new Date());
  const get = (type) => parts.find((x) => x.type === type)?.value ?? "";
  const zone = /\+1|BST/.test(get("timeZoneName")) ? "BST" : "GMT";
  return `${get("hour")}:${get("minute")} ${zone}`;
}

/** Current time in Glasgow, refreshed every 15s. */
function useGlasgowTime() {
  const [time, setTime] = useState(glasgowTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(glasgowTime()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Apple-style input with a floating label. The label follows the input so CSS can react to :focus / :placeholder-shown. */
function Field({ id, label, as = "input", className = "", ...rest }) {
  const Tag = as;
  return (
    <div className={`ct-field ${className}`.trim()}>
      <Tag id={id} className="ct-input" placeholder=" " {...rest} />
      <label htmlFor={id} className="ct-label">
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const time = useGlasgowTime();
  const sending = status === "sending";

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || sending) return;

    // Honeypot: a filled "company" field means a bot. Drop it without feedback.
    if (form.elements.company?.value) {
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const onInput = () => {
    if (status === "sent" || status === "error") setStatus("idle");
  };

  return (
    <Section id="contact" theme="alt">
      <Container wide>
        <div className="ct-grid">
          <div className="ct-left">
            <Reveal stagger={0.08} className="ct-lead">
              <p className="t-eyebrow mb-3">{contact.eyebrow}</p>
              <h2 className="t-headline">{contact.headline}</h2>
              <p className="t-lede mt-5">{contact.description}</p>
            </Reveal>

            <Reveal as="ul" stagger={0.08} delay={0.15} className="ct-channels" aria-label="Ways to get in touch">
              {channels.map(({ key, label, sub, href, icon, external }) => {
                const Icon = icon;
                return (
                <li key={key}>
                  <a
                    href={href}
                    className="card-raised ct-channel"
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  >
                    <span className="ct-channel-icon" aria-hidden="true">
                      <Icon width={20} height={20} />
                    </span>
                    <span className="ct-channel-text">
                      <span className="t-body ct-channel-label">{label}</span>
                      <span className="t-body-sm ct-channel-sub">{sub}</span>
                    </span>
                    <IconArrowUpRight className="ct-arrow" width={18} height={18} />
                  </a>
                </li>
                );
              })}
            </Reveal>

            <Reveal delay={0.4} y={16}>
              <p className="t-caption ct-note">{copy.note}</p>
              <p className="t-caption ct-time">Local time {time}</p>
            </Reveal>
          </div>

          <div className="ct-right">
            <Reveal y={40} delay={0.2}>
              <div className="card-raised ct-form-card">
                <form ref={formRef} className="ct-form" onSubmit={onSubmit} onInput={onInput}>
                  <Field id="ct-name" name="name" label="Name" type="text" autoComplete="name" required />
                  <Field id="ct-email" name="email" label="Email" type="email" inputMode="email" autoComplete="email" required />
                  <Field id="ct-message" name="message" label="Message" as="textarea" rows={5} className="ct-field-grow" required />

                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="ct-company">Company</label>
                    <input id="ct-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <Button type="submit" variant="primary" className="ct-submit" disabled={sending} aria-busy={sending}>
                    {sending ? "Sending…" : "Send message"}
                  </Button>

                  <p className="ct-status t-body-sm" role="status" aria-live="polite" data-state={status}>
                    {status === "sent" ? (
                      <span key="sent" className="ct-status-msg">
                        {copy.sent}
                      </span>
                    ) : null}
                    {status === "error" ? (
                      <span key="error" className="ct-status-msg">
                        {copy.failed}{" "}
                        <a className="link" href={mailto}>
                          {profile.email}
                        </a>
                        .
                      </span>
                    ) : null}
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
