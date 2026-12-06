"use client";

import { useEffect, useState } from "react";
import {
  Languages,
  Download,
  Code2,
  Server,
  Database,
  MapPin,
  ShieldCheck,
  Terminal,
  Eye,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Users,
  Layers,
  Zap,
  Globe,
  X,
} from "lucide-react";
import { Lang, links, projects, t, toolkit } from "@/lib/data";

type IconProps = { size?: number; color?: string };

const Github = ({ size = 24, color = "currentColor" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    aria-hidden="true"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const Linkedin = ({ size = 24, color = "currentColor" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const icons: Record<string, React.ReactNode> = {
  code: <Code2 />,
  server: <Server />,
  db: <Database />,
  map: <MapPin />,
  shield: <ShieldCheck />,
  term: <Terminal />,
};
const metricIcons = [
  <Users key="a" />,
  <Layers key="b" />,
  <Zap key="c" />,
  <Globe key="d" />,
];
const ids = ["vision", "profile", "metrics", "projects", "toolkit", "contact"];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en"); // غيّريها إلى "ar" لو بدك الموقع يفتح بالعربي
  const [open, setOpen] = useState<string | null>(null);
  const c = t[lang];
  const sel = projects.find((p) => p.id === open) || null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("has-scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  return (
    <div dir={c.dir} className={lang === "ar" ? "ar" : ""}>
      <header className="nav">
        <a href="#vision" className="logo">
          <span className="dot" />
          DEMA BADAH
        </a>
        <nav>
          {c.nav.map((n, i) => (
            <a key={n} href={`#${ids[i]}`}>
              {n}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="btn-outline"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
          >
            <Languages size={18} /> {c.switch}
          </button>
          <a className="btn-outline gold" href={links.cv} download>
            <Download size={18} /> {c.cv}
          </a>
        </div>
      </header>

      <section id="vision" className="hero reveal-on-scroll">
        <span className="pill mono">
          <Sparkles className="hero-sparkle" size={16} /> {c.badge}
        </span>
        <h1>
          <span className="white">{c.h1a}</span>
          <span className="grad">{c.h1b}</span>
        </h1>
        <p className="lead">{c.heroP}</p>
        <div className="row">
          <a href="#projects" className="btn-main">
            {c.cta1}
          </a>
          <a href="#contact" className="btn-ghost">
            {c.cta2}
          </a>
        </div>
      </section>

      <section id="profile" className="sec reveal-on-scroll">
        <span className="pill mono">{c.profTag}</span>
        <h2>{c.profTitle}</h2>
        <div className="profile-card reveal-on-scroll">
          <div className="photo-wrap">
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={links.photo} alt={c.name} loading="lazy" decoding="async" />
              <span className="photo-tag">{c.photoTag}</span>
            </div>
            <span className="avail mono">
              <i /> {c.avail}
            </span>
          </div>
          <div className="info">
            <h3>{c.name}</h3>
            <p className="role mono">{c.role}</p>
            <p>{c.bio1}</p>
            <p className="muted">{c.bio2}</p>
            <div className="chips">
              {c.chips.map((x, i) => (
                <span key={x} className={`chip chip${i}`}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="metrics" className="sec reveal-on-scroll">
        <span className="pill mono">{c.metTag}</span>
        <h2>{c.metTitle}</h2>
        <div className="grid4">
          {c.metrics.map(([n, l], i) => (
            <div className="card metric" key={l}>
              <div className="icon">{metricIcons[i]}</div>
              <b>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="sec wide reveal-on-scroll">
        <span className="pill mono">{c.projTag}</span>
        <h2>{c.projTitle}</h2>
        <div className="grid3 projects">
          {projects.map((p) => {
            const x = p[lang];
            return (
              <article
                className={`card proj reveal-on-scroll${open === p.id ? " is-selected" : ""}`}
                key={p.id}
              >
                <div className="thumb">
                  <span className="tag mono">{p.tag[lang]}</span>
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={x.title} loading="lazy" decoding="async" />
                  ) : (
                    <span className="thumb-title">{x.title}</span>
                  )}
                </div>
                <div className="body">
                  <p className="kind mono">{x.kind}</p>
                  <h4>{x.title}</h4>
                  <p className="muted">{x.short}</p>
                  <div className="stack">
                    {p.stack.map((s) => (
                      <span className="mono" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="foot">
                  <button className="btn-outline" onClick={() => setOpen(p.id)}>
                    <Eye size={16} /> {c.details}
                  </button>
                  <div className="foot-r">
                    <a
                      className="icon-btn"
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      className="btn-main sm"
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {c.live} <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="toolkit" className="sec reveal-on-scroll">
        <span className="pill mono">{c.toolTag}</span>
        <h2>{c.toolTitle}</h2>
        <p className="sub">{c.toolSub}</p>
        <div className="grid3 narrow">
          {toolkit.map((k) => (
            <div className="card tool reveal-on-scroll" key={k.icon}>
              <div className="icon">{icons[k.icon]}</div>
              <h4>{k[lang][0]}</h4>
              <p className="muted">{k[lang][1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="sec reveal-on-scroll">
        <span className="pill mono">{c.conTag}</span>
        <h2>{c.conTitle}</h2>
        <p className="sub">{c.conSub}</p>
        <div className="contacts">
          <a
            className="card contact reveal-on-scroll"
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={36} color="#25d366" />
            <b>{c.wa[0]}</b>
            <span className="mono">{c.wa[1]}</span>
          </a>
          <a
            className="card contact reveal-on-scroll"
            href={links.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={36} color="#ffb800" />
            <b>{c.gh[0]}</b>
            <span className="mono">{c.gh[1]}</span>
          </a>
          <a
            className="card contact reveal-on-scroll"
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={36} color="#ffb800" />
            <b>{c.li[0]}</b>
            <span className="mono">{c.li[1]}</span>
          </a>
        </div>
      </section>

      <footer className="mono">{c.foot}</footer>

      {sel && (
        <div className="modal-bg" onClick={() => setOpen(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={sel[lang].title}
            dir={c.dir}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-x"
              onClick={() => setOpen(null)}
              aria-label={c.L.close}
            >
              <X size={22} />
            </button>
            <div className="modal-preview">
              {sel.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={sel.image}
                  alt={sel[lang].title}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span>{sel[lang].title}</span>
              )}
            </div>
            <p className="kind mono">{sel[lang].kind}</p>
            <h3>{sel[lang].title}</h3>
            <p className="modal-short">{sel[lang].short}</p>
            {sel[lang].idea && <p className="quote">{sel[lang].idea}</p>}
            <h5>{c.L.problem}</h5>
            <p>{sel[lang].problem}</p>
            <h5>{c.L.solution}</h5>
            <p>{sel[lang].solution}</p>
            <h5>{c.L.features}</h5>
            <ul>
              {sel[lang].features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h5>{c.L.tools}</h5>
            <div className="stack">
              {sel[lang].tools.map((s) => (
                <span className="mono" key={s}>
                  {s}
                </span>
              ))}
            </div>
            {sel[lang].challenge && (
              <>
                <h5>{c.L.challenge}</h5>
                <p>{sel[lang].challenge}</p>
              </>
            )}
            <div className="modal-foot">
              <a
                className="btn-outline"
                href={sel.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                className="btn-main sm"
                href={sel.demo}
                target="_blank"
                rel="noreferrer"
              >
                {c.live} <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
