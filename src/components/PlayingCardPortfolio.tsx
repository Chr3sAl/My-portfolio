"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Github, GraduationCap, Layers3, Mail, Sparkles } from "lucide-react";
import { projects } from "@/data/projects";

type CardId = "contact" | "about" | "home" | "projects" | "skills" | "experience";

const cards: { id: CardId; label: string; number: string; eyebrow: string }[] = [
  { id: "contact", label: "CONTACT", number: "06", eyebrow: "LET'S CONNECT" },
  { id: "about", label: "ABOUT", number: "02", eyebrow: "THE PERSON BEHIND THE CODE" },
  { id: "home", label: "HOME", number: "01", eyebrow: "SOFTWARE ENGINEER" },
  { id: "projects", label: "PROJECTS", number: "03", eyebrow: "SELECTED WORK" },
  { id: "skills", label: "SKILLS", number: "04", eyebrow: "TOOLS & TECHNOLOGIES" },
  { id: "experience", label: "EXPERIENCE", number: "05", eyebrow: "EDUCATION & JOURNEY" },
];

export default function PlayingCardPortfolio() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [flipped, setFlipped] = useState(false);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const suppressClick = useRef(false);
  const activeCard = cards[activeIndex];

  const move = useCallback((direction: number) => {
    setActiveIndex((current) => Math.min(cards.length - 1, Math.max(0, current + direction)));
    setFlipped(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Escape") setFlipped(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    startX.current = event.clientX;
    startY.current = event.clientY;
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    if (startX.current === null || startY.current === null) return;
    const dx = event.clientX - startX.current;
    const dy = event.clientY - startY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) { suppressClick.current = true; move(dx < 0 ? 1 : -1); window.setTimeout(() => { suppressClick.current = false; }, 80); }
    startX.current = null;
    startY.current = null;
  };

  const renderBack = (id: CardId) => {
    if (id === "home") return (
      <div className="card-content home-content">
        <div className="home-profile">
          <div className="profile-frame"><Image src="/profile.jpg" alt="Christian Toky" width={104} height={104} priority /></div>
          <div><p className="eyebrow">HELLO, I'M</p><h2>Christian Toky</h2><p className="role-line">Software Engineer</p></div>
        </div>
        <p className="back-lead">Building software. Solving problems. Creating possibilities.</p>
        <p className="back-copy">I’m a Computer Science student interested in creating useful digital products, exploring new technologies, and turning ideas into working software.</p>
        <div className="home-actions">
          <button className="small-action" onClick={() => { setActiveIndex(3); setFlipped(false); }}>Explore my work <ArrowUpRight size={15} /></button>
          <a className="small-action secondary-action" href="https://github.com/Chr3sAl" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
        </div>
      </div>
    );
    if (id === "about") return (
      <div className="card-content">
        <p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curious by nature.<br/>Builder by choice.</h2>
        <p className="back-copy">I’m Christian Toky, a Computer Science / Software Engineering student at Wuhan University of Technology. I enjoy learning how software works from the interface down to the systems behind it.</p>
        <div className="info-tile"><GraduationCap size={20}/><div><strong>Wuhan University of Technology</strong><span>Computer Science / Software Engineering</span></div></div>
        <div className="info-tile"><Code2 size={20}/><div><strong>What interests me</strong><span>Software engineering · Web applications · Backend systems · AI</span></div></div>
        <p className="micro-note">Always learning. Always building.</p>
      </div>
    );
    if (id === "projects") return (
      <div className="card-content">
        <p className="eyebrow">SELECTED WORK</p><h2>Things I’ve<br/>been building.</h2>
        <div className="project-list">
          {projects.slice(0, 3).map((project, index) => (
            <Link href={`/projects/${project.slug}`} className="project-row" key={project.slug}>
              <span className="project-index">0{index + 1}</span><span className="project-details"><strong>{project.title}</strong><small>{project.shortDescription}</small></span><ArrowUpRight size={17}/>
            </Link>
          ))}
        </div>
        <Link href="/projects" className="text-link">View all projects <ArrowRight size={15}/></Link>
      </div>
    );
    if (id === "skills") return (
      <div className="card-content">
        <p className="eyebrow">TECHNICAL TOOLKIT</p><h2>Tools I use<br/>to make things.</h2>
        <div className="skill-groups">
          <div><span>LANGUAGES</span><p>TypeScript · JavaScript · Python · Java</p></div>
          <div><span>FRONTEND</span><p>React · Next.js · Tailwind CSS</p></div>
          <div><span>BACKEND & DATA</span><p>NestJS · Node.js · PostgreSQL · Prisma</p></div>
          <div><span>TOOLS & DEPLOYMENT</span><p>Git · GitHub · Vercel · REST APIs</p></div>
        </div>
        <Link href="/tech-stack" className="text-link">Explore technical stack <ArrowRight size={15}/></Link>
      </div>
    );
    if (id === "experience") return (
      <div className="card-content">
        <p className="eyebrow">EDUCATION & JOURNEY</p><h2>Growing through<br/>every project.</h2>
        <div className="timeline-item"><span className="timeline-dot"/><div><strong>Computer Science / Software Engineering</strong><p>Wuhan University of Technology</p><small>Expected graduation · 2027</small></div></div>
        <div className="timeline-item"><span className="timeline-dot"/><div><strong>Independent projects</strong><p>Building and improving web applications, backend services and personal products.</p></div></div>
        <p className="micro-note">This section will grow as I gain professional experience.</p>
      </div>
    );
    return (
      <div className="card-content">
        <p className="eyebrow">LET'S CONNECT</p><h2>Have an idea?<br/>Let’s talk.</h2>
        <p className="back-copy">I’m open to connecting with developers, collaborating on interesting projects, and hearing about software engineering opportunities.</p>
        <a className="contact-link" href="https://github.com/Chr3sAl" target="_blank" rel="noreferrer"><Github size={19}/><span><strong>GitHub</strong><small>github.com/Chr3sAl</small></span><ArrowUpRight size={17}/></a>
        <a className="contact-link" href="https://github.com/Chr3sAl/My-portfolio" target="_blank" rel="noreferrer"><Layers3 size={19}/><span><strong>Portfolio repository</strong><small>Explore the source code</small></span><ArrowUpRight size={17}/></a>
        <p className="micro-note">More contact channels can be added when ready.</p>
      </div>
    );
  };

  return (
    <main className="portfolio-shell">
      <header className="portfolio-header">
        <Link href="/" className="brand-mark"><span className="brand-symbol">CT</span><span>CHRISTIAN TOKY<small>SOFTWARE ENGINEER</small></span></Link>
        <div className="header-note"><span className="status-dot"/> PERSONAL PORTFOLIO</div>
        <a className="header-github" href="https://github.com/Chr3sAl" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19}/></a>
      </header>

      <section className="card-stage-wrap">
        <div className="stage-heading"><p>AN INTERACTIVE PORTFOLIO</p><h1>Pick a card. <span>Discover my world.</span></h1><p className="stage-subtitle">Select a card to turn it over. Swipe or use the arrows to explore.</p></div>
        <div className="playing-card-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { startX.current = null; startY.current = null; }} aria-label="Playing card portfolio navigation">
          {cards.map((card, index) => {
            const offset = index - activeIndex;
            const visible = Math.abs(offset) <= 2;
            const isActive = offset === 0;
            return (
              <div
                key={card.id}
                role="button"
                className={\`playing-card offset-\${offset < 0 ? "neg-" + Math.abs(offset) : offset} \${isActive ? "is-active" : ""} \${flipped && isActive ? "is-flipped" : ""}\`}
                style={{ zIndex: 20 - Math.abs(offset), opacity: visible ? (isActive ? 1 : Math.abs(offset) === 1 ? 0.82 : 0.48) : 0, pointerEvents: visible ? "auto" : "none" }}
                onClick={(event) => {
                  if (suppressClick.current || (event.target as HTMLElement).closest("a,button")) return;
                  if (!isActive) { setActiveIndex(index); setFlipped(false); }
                  else setFlipped((value) => !value);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (!isActive) { setActiveIndex(index); setFlipped(false); }
                    else setFlipped((value) => !value);
                  }
                }}
                aria-label={isActive ? \`\${flipped ? "Show front of" : "Flip"} \${card.label} card\` : \`Select \${card.label} card\`}
                aria-pressed={isActive && flipped}
                tabIndex={visible ? 0 : -1}
              >
                <span className="playing-card-inner">
                  <span className="card-face card-front">
                    <span className="card-corner top-corner"><small>{card.number}</small><b>✦</b></span>
                    <span className="card-front-center"><span className="card-front-mark"><Sparkles size={25}/></span><strong>{card.label}</strong><small>{card.eyebrow}</small></span>
                    <span className="card-corner bottom-corner"><small>{card.number}</small><b>✦</b></span>
                    <span className="card-edge-glow"/>
                  </span>
                  <span className="card-face card-back">
                    <span className="back-topline"><span>CHRISTIAN TOKY</span><span>{card.number} / 06</span></span>
                    {renderBack(card.id)}
                    <span className="back-bottomline"><span>TURN IDEAS INTO SOFTWARE</span><span>✦</span></span>
                  </span>
                </span>
              </div>
            );
          })}
        </div>
        <div className="card-controls">
          <button type="button" className="round-control" onClick={() => move(-1)} disabled={activeIndex === 0} aria-label="Previous card"><ArrowLeft size={19}/></button>
          <div className="card-progress" aria-label={`Card ${activeIndex + 1} of 6`}>
            {cards.map((card, index) => <button key={card.id} type="button" onClick={() => { setActiveIndex(index); setFlipped(false); }} className={index === activeIndex ? "progress-dot active" : "progress-dot"} aria-label={`Go to ${card.label}`}/>)}
          </div>
          <button type="button" className="round-control" onClick={() => move(1)} disabled={activeIndex === cards.length - 1} aria-label="Next card"><ArrowRight size={19}/></button>
        </div>
        <div className="gesture-hint"><span><ArrowLeft size={13}/> SWIPE</span><span className="hint-divider"/> <span>CLICK TO FLIP <ArrowDown size={13}/></span><span className="hint-divider"/> <span>SWIPE <ArrowRight size={13}/></span></div>
        <p className="active-card-label">{activeCard.number} — {activeCard.label}{flipped ? " · REVEALED" : " · TAP TO REVEAL"}</p>
      </section>
      <footer className="portfolio-footer"><span>© {new Date().getFullYear()} CHRISTIAN TOKY</span><span>DESIGNED TO BE DISCOVERED</span><span>BUILT WITH NEXT.JS & TYPESCRIPT</span></footer>
    </main>
  );
}
