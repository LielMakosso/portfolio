import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin, ExternalLink, Phone, Send, Menu, X, Network, Code2, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { projects, profile } from "./data/projects";

const NAV = [
  { id: "work", label: "Réalisations" },
  { id: "about", label: "Profil" },
  { id: "contact", label: "Contact" },
];

const ROLES = ["Ingénieur Réseaux & Systèmes", "Développeur Fullstack", "Intégrateur de solutions IA"];

const SKILLS = [
  { icon: Network, title: "Réseaux & Sécurité", text: "Wi-Fi, routage, supervision" },
  { icon: Code2, title: "Développement web", text: "React · Django · Laravel" },
  { icon: Sparkles, title: "IA générative", text: "Assistants et chatbots" },
];

const STACK = ["React", "Django", "Laravel", "Node.js", "PostgreSQL", "API Rest", "MySQL", "Tailwind CSS", "React Native", "WebSockets", "Wi-Fi", "Routage", "Supervision"];

const TERMINAL = [
  ["whoami", "Liel-MAKOSSO · Dakar"],
  ["skills --reseau", "Wi-Fi, routage, sécurité, supervision"],
  ["skills --web", "React JS, React Native, Django, Laravel, API Rest,"],
  ["skills --ia", "assistants et chatbots"],
  ["status", "ouvert aux projets et opportunités"],
];

/* Carte "terminal" du hero : les lignes apparaissent une à une */
function Terminal() {
  return (
    <div className="float rounded-2xl border border-white/15 bg-ink-soft/80 backdrop-blur-xl shadow-2xl shadow-blue/30 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] font-mono text-mist">liel@portfolio: ~</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-relaxed space-y-3">
        {TERMINAL.map(([cmd, out], i) => (
          <div key={cmd} className="type-line" style={{ animationDelay: `${0.6 + i * 0.5}s` }}>
            <p className="text-blue-light"><span className="text-wa">$</span> {cmd}</p>
            <p className="text-mist">{out}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Formulaire de contact : envoi par e-mail via FormSubmit */
function ContactForm() {
  const [status, setStatus] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          _subject: "Nouveau message depuis votre portfolio",
          _template: "table",
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field = "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/15";

  return (
    <form onSubmit={send} className="rounded-3xl border border-line bg-card p-6 md:p-8 shadow-xl shadow-ink/5">
      <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-6 text-center">Envoyez-moi un message</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-sm font-semibold">
          Nom
          <input name="name" required autoComplete="name" placeholder="Votre nom" className={field} />
        </label>
        <label className="text-sm font-semibold">
          E-mail
          <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.com" className={field} />
        </label>
      </div>
      <label className="block mt-4 text-sm font-semibold">
        Message
        <textarea name="message" required rows={4} placeholder="Parlez-moi de votre projet…" className={field} />
      </label>
      {/* piège anti-spam, invisible */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-blue text-white text-sm font-semibold hover:bg-ink transition-colors disabled:opacity-60 cursor-pointer">
          <Send size={16} /> {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
        </button>
        <p role="status" className="text-sm font-medium">
          {status === "sent" && <span className="text-green-700">Merci, votre message a bien été envoyé.</span>}
          {status === "error" && (
            <span className="text-red-700">
              L'envoi a échoué. Écrivez-moi à <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* État du header : fond au défilement, barre de progression, section active */
function useScrollState() {
  const [state, setState] = useState({ scrolled: false, progress: 0, active: "" });
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let active = "";
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) active = id;
      });
      if (max > 0 && y >= max - 2) active = "contact";
      setState({ scrolled: y > 20, progress: max > 0 ? y / max : 0, active });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return state;
}

function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let delay = deleting ? 30 : 65;
    if (!deleting && length === word.length) delay = 1800;
    const t = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [length, deleting, index, words]);

  return (
    <span aria-label={words.join(", ")}>
      <span aria-hidden="true">{words[index].slice(0, length)}</span>
      <span aria-hidden="true" className="caret text-blue-light">|</span>
    </span>
  );
}

/* Fond animé : un réseau de nœuds reliés entre eux */
function NetworkCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes = [], w = 0, h = 0, frame;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: Math.min(80, Math.floor((w * h) / 14000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
      if (still) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(126,166,255,${0.28 * (1 - d / 130)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(126,166,255,0.7)";
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    resize();
    if (!still) draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}

export default function App() {
  useReveal();
  const { scrolled, progress, active } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      {/* ===== HEADER ===== */}
      <header
        className={`header-in fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${
          scrolled || menuOpen ? "bg-ink/90 backdrop-blur-xl shadow-lg shadow-ink/30" : "bg-transparent"
        }`}
      >
        <div className={`max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <a href="#top" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue to-blue-light flex items-center justify-center text-xs font-bold transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              LM
            </span>
            <span className="hidden sm:block leading-tight">
              <span className="block text-sm font-semibold">{profile.name}</span>
              <span className="block text-[10px] font-mono text-mist">Réseaux · Web · IA</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`px-4 py-1.5 rounded-full transition-all duration-300 ${
                  active === n.id ? "bg-blue text-white" : "text-mist hover:text-white hover:bg-white/10"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-white text-ink hover:bg-blue-light transition-colors"
            >
              Me contacter
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-full border border-white/15"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden px-6 pb-5 flex flex-col gap-1">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)} className="py-3 border-t border-white/10 text-sm">
                {n.label}
              </a>
            ))}
          </nav>
        )}

        <div
          className="h-0.5 bg-gradient-to-r from-blue to-blue-light origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* ===== HERO ===== */}
      <section id="top" className="relative overflow-hidden bg-ink text-white px-6 pt-40 pb-24 md:pt-48 md:pb-36">
        <div className="glow w-96 h-96 bg-blue/40 -top-20 -right-10" />
        <div className="glow w-80 h-80 bg-blue-light/20 bottom-0 -left-20" style={{ animationDelay: "-7s" }} />
        <NetworkCanvas />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-7 min-w-0">
            <p className="reveal inline-flex items-center gap-3 text-xs font-mono px-4 py-2 rounded-full border border-white/15 bg-white/5 mb-8">
              <span className="relative flex w-2 h-2">
                <span className="ping-soft absolute inset-0 rounded-full bg-wa" />
                <span className="relative w-2 h-2 rounded-full bg-wa" />
              </span>
              Portfolio 2026
            </p>

            <h1 className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Je conçois des systèmes{" "}
              <span className="shine font-serif italic font-normal pr-1">fiables</span>{" "}
              et des expériences web qui le sont tout autant.
            </h1>

            <p className="reveal mt-7 min-h-7 text-sm md:text-lg font-mono text-blue-light">
              <Typewriter words={ROLES} />
            </p>

            <p className="reveal mt-6 text-base md:text-lg text-mist leading-relaxed max-w-xl">
              Je suis <strong className="text-white font-semibold">Liel Makosso</strong>,
              ingénieur réseaux & systèmes et développeur fullstack. Je conçois des
              applications web sécurisées, performantes et intégrant l'intelligence
              artificielle.
            </p>

            <div className="reveal mt-9 flex flex-wrap gap-3">
              <a href="#work" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue text-sm font-semibold shadow-lg shadow-blue/40 hover:bg-white hover:text-ink transition-colors">
                Voir les réalisations
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-sm font-semibold hover:bg-white/10 transition-colors">
                <Mail size={16} /> Me contacter
              </a>
            </div>
          </div>

          <div className="reveal lg:col-span-5 min-w-0">
            <Terminal />
          </div>
        </div>
      </section>

      {/* Bandeau des technologies en défilement */}
      <div className="bg-ink-soft text-mist py-4 overflow-hidden" aria-label={`Technologies : ${STACK.join(", ")}`}>
        <div className="marquee flex w-max" aria-hidden="true">
          {[...STACK, ...STACK].map((t, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 text-sm font-mono whitespace-nowrap">
              {t} <span className="text-blue-light">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== RÉALISATIONS ===== */}
      <section id="work" className="px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue mb-3">01 Réalisations</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Réalisations</h2>
              <p className="mt-5 text-lg md:text-xl text-muted leading-relaxed">
                De l'idée à la mise en ligne : des solutions concrètes, du site
                institutionnel à l'assistant IA.
              </p>
            </div>
            <dl className="flex gap-10 m-0">
              {[
                [projects.length, "projets réalisés"],
                [projects.filter((p) => p.livre).length, "projets livrés"],
              ].map(([n, label]) => (
                <div key={label} className="flex flex-col border-l-4 border-blue pl-5">
                  <dt className="order-2 text-sm font-semibold text-muted">{label}</dt>
                  <dd className="m-0 text-5xl md:text-6xl font-bold tracking-tight">{n}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <article
                key={project.id}
                className={`reveal group ${i === projects.length - 1 && projects.length % 2 !== 0 ? "sm:col-span-2 sm:max-w-[calc(50%-1rem)]" : ""}`}
              >
                <div className="h-full flex flex-col rounded-3xl bg-card border border-line p-4 transition-all duration-500 hover:-translate-y-2 hover:border-blue/50 hover:shadow-2xl hover:shadow-blue/15">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-paper-dim mb-5">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={`w-full h-full group-hover:scale-105 transition-transform duration-700 ${project.category === "Application Mobile" ? "object-contain p-3" : "object-cover object-top"}`}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://placehold.co/800x600/dde5f2/1e4fd8?text=${encodeURIComponent(project.title)}`;
                      }}
                    />
                  </div>

                  <div className="flex-1 flex flex-col px-2 pb-2">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-blue">{project.category}</span>
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-ink transition-colors" aria-label="Code source">
                          <FaGithub size={18} />
                        </a>
                      )}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-2">{project.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-soft text-blue">{t}</span>
                      ))}
                    </div>
                    {(project.demo || project.github) && (
                      <a
                        href={project.demo || project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="self-start inline-flex items-center gap-1.5 mt-auto pt-5 text-sm font-semibold hover:text-blue transition-colors"
                      >
                        {project.demo ? "Voir le projet" : "Voir sur GitHub"} <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROFIL ===== */}
      <section id="about" className="relative overflow-hidden bg-ink text-white px-6 py-24 md:py-32">
        <div className="dots absolute inset-0" />
        <div className="glow w-96 h-96 bg-blue/30 -left-32 top-10" />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <div className="reveal md:col-span-5">
            <div className="relative max-w-sm mx-auto">
              <div className="absolute inset-0 rotate-3 rounded-3xl bg-gradient-to-br from-blue to-blue-light/40" />
              <figure className="group relative m-0 aspect-[4/5] rounded-3xl overflow-hidden bg-ink-soft">
                <img
                  src="/images/profil.png"
                  alt="Liel Makosso"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://ui-avatars.com/api/?name=Liel+Makosso&background=13233d&color=f7f8fa&size=512";
                  }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 pt-20 bg-gradient-to-t from-ink via-ink/70 to-transparent">
                  <p className="text-lg font-bold">{profile.name}</p>
                  <p className="text-xs font-mono text-blue-light mt-1">Master 2 Réseaux & Systèmes</p>
                  <p className="flex items-center gap-1.5 text-xs text-mist mt-2">
                    <MapPin size={13} /> {profile.location}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Texte */}
          <div className="reveal md:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-light mb-3">02 Profil</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
              Ingénierie réseau,{" "}
              <span className="font-serif italic font-normal text-blue-light">développement</span>{" "}
              et IA.
            </h2>
            <div className="space-y-4 text-base text-mist leading-relaxed">
              <p>
                Actuellement en Master 2 Réseaux & Systèmes à Dakar, je combine une
                solide expérience en ingénierie réseau et sécurité avec une pratique
                quotidienne du développement web et de l'IA générative.
              </p>
              <p>
                J'aime les projets concrets : un site qui se positionne, un réseau
                qui tient, un assistant qui répond. Autonome, orienté solutions, je
                cherche à mettre ces compétences au service d'équipes exigeantes.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              {SKILLS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-light/50 hover:bg-white/10">
                  <Icon size={20} className="text-blue-light mb-4" />
                  <p className="text-sm font-semibold mb-1">{title}</p>
                  <p className="text-xs text-mist leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="bg-paper-dim px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-24 items-center">
          <div className="reveal">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue mb-3">03 Contact</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Un projet réseau, web ou{" "}
              <span className="font-serif italic font-normal text-blue">IA</span> ?
              <br />
              Écrivons-le ensemble.
            </h2>
            <p className="text-lg text-muted leading-relaxed max-w-md">
              Parlez-moi de votre besoin ou du poste à pourvoir : je vous réponds
              rapidement avec une proposition claire.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-blue transition-colors"
            >
              <Mail size={17} /> M'envoyer un email
            </a>
          </div>

          <address className="reveal not-italic divide-y divide-line border-y border-line">
            {[
              { icon: Phone, Send, label: "Téléphone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
              { icon: Mail, label: "Adresse e-mail", value: profile.email, href: `mailto:${profile.email}` },
              { icon: MapPin, label: "Adresse", value: "208 Rue GD, Dakar, Sénégal" },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-5 py-6">
                <span className="w-12 h-12 shrink-0 rounded-full bg-ink text-blue-light flex items-center justify-center">
                  <Icon size={19} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-muted mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="text-base md:text-lg font-semibold break-all hover:text-blue transition-colors">{value}</a>
                  ) : (
                    <p className="text-base md:text-lg font-semibold">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </address>
        </div>
        <div className="reveal max-w-xl mx-auto mt-20">
          <ContactForm />
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-ink px-6 pt-12 pb-24 sm:pb-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-mist sm:pr-16">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <div className="flex items-center gap-6 text-sm">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <FaGithub size={18} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <FaLinkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* ===== BOUTON WHATSAPP FLOTTANT (vert, s'étire au survol) ===== */}
      <a
        href={`https://wa.me/${profile.whatsapp}?text=Bonjour%20Liel%2C%20je%20souhaite%20discuter%20d'un%20projet.`}
        target="_blank"
        rel="noreferrer"
        className="group fixed bottom-6 right-6 z-50 flex items-center h-14 rounded-full bg-wa text-white shadow-lg shadow-ink/30 hover:bg-wa-dark transition-colors"
        aria-label="Écrire sur WhatsApp"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-500 ease-out group-hover:max-w-52 group-hover:pl-6 group-hover:opacity-100 group-focus-visible:max-w-52 group-focus-visible:pl-6 group-focus-visible:opacity-100">
          Écrire sur WhatsApp
        </span>
        <span className="w-14 h-14 shrink-0 flex items-center justify-center">
          <FaWhatsapp size={28} />
        </span>
      </a>
    </div>
  );
}