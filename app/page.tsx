'use client';

import { useEffect, useRef, useState } from 'react';
import { BookOpen, Sprout, Layers3, Github, Linkedin, Mail, Download, Menu, X, Check, Copy, Code2, ChevronRight, ChevronLeft, MessageSquare, FileText, ListChecks, CheckCircle2 } from 'lucide-react';
import { projects, type Project } from './data';
import ProjectPreview from './project-preview';

const email = 'alvininigo36@gmail.com';

export default function Home() {
  const [commentary, setCommentary] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<Project | 'overview' | 'contact' | null>(null);
  const [contactSubject, setContactSubject] = useState('Hello Alvin');
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (active) {
      if (!dialog.current?.open) previousFocus.current = document.activeElement as HTMLElement;
      dialog.current?.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialog.current?.close();
      document.body.style.overflow = '';
      previousFocus.current?.focus();
    }
    return () => { document.body.style.overflow = ''; };
  }, [active]);
  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timeout);
  }, [copied]);

  function openContact(subject = 'Hello Alvin') { setContactSubject(subject); setCopied(false); setCopyError(false); setActive('contact'); }
  const gmailUrl = 'https://mail.google.com/mail/?' + new URLSearchParams({view: 'cm', fs: '1', to: email, su: contactSubject}).toString();
  const outlookUrl = 'https://outlook.live.com/mail/0/deeplink/compose?' + new URLSearchParams({to: email, subject: contactSubject}).toString();

  function openProject(project: Project) { setStep(0); setActive(project); }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  const closeMenu = () => setMenuOpen(false);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container nav-inner">
      <a className="brand" href="#" aria-label="Alvin Anto home">alvin<span>.</span></a>
      <button className="menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav id="navigation" className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation"><a onClick={closeMenu} href="#work">Work</a><a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#experience">Experience</a><a onClick={closeMenu} href="#contact">Contact</a><a className="nav-resume" href="/alvin-anto-resume.pdf" target="_blank" rel="noreferrer">Résumé <Download size={14}/></a></nav>
    </div></header>

    <main id="main">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">ALVIN ANTO M <span>/</span> DEVELOPER</p><h1 id="hero-title">A little curiosity.<br/>A lot of <span>building.</span></h1><p className="hero-description">I turn problems I notice into software people can use. Currently studying at Thiagarajar College of Engineering and building across web development and applied AI.</p><div className="hero-actions"><a href="#work" className="button primary">Explore my work</a><button className="button secondary" onClick={() => setActive('overview')}>The 60-second version</button></div><div className="hero-meta"><span>Virudhunagar, Tamil Nadu</span><span className="meta-divider"/><span>B.Tech · Class of 2028</span></div></div>
        <figure className="profile-card"><div className="profile-image"><img src="/alvin-anto-profile.png" alt="Alvin Anto wearing a dark suit and glasses" width="1254" height="1254" fetchPriority="high"/></div><figcaption><strong>Alvin Anto M</strong><span>Developer · B.Tech, Class of 2028</span><p>Curious about the problem.<br/>Thoughtful about the solution.</p></figcaption></figure>
      </section>

      <section id="work" className="work-section section container" aria-labelledby="work-heading">
        <div className="section-header"><div><p className="eyebrow">SELECTED WORK</p><h2 id="work-heading">Three problems. Three projects.</h2><p className="section-description">The context, the work, and the thinking behind it.</p></div><label className="commentary-toggle"><input type="checkbox" checked={commentary} onChange={e => setCommentary(e.target.checked)}/><span className="switch" aria-hidden="true"/><span>Alvin’s commentary</span><MessageSquare size={15}/></label></div>
        <div className="projects">{projects.map((project, index) => <article className={'project project-' + project.id} key={project.id}>
          <ProjectPreview id={project.id}/>
          <div className="project-copy"><div className="project-meta">{index === 0 ? <BookOpen size={17}/> : index === 1 ? <Sprout size={17}/> : <Layers3 size={17}/>}<span>{project.category}</span></div><h3>{project.name}</h3><p className="project-hook">{project.title}</p><p className="project-description">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><button className="text-link" onClick={() => openProject(project)}>Read the story <ChevronRight size={16}/></button>{project.live && <a className="muted-link" href={project.live} target="_blank" rel="noreferrer">Live project</a>}{project.github && <a className="muted-link" href={project.github} target="_blank" rel="noreferrer">GitHub source</a>}</div>{commentary && <div className="commentary"><MessageSquare size={16}/><p>{project.note}</p></div>}</div>
        </article>)}</div>
      </section>

      <section id="about" className="about-section"><div className="container section about-grid"><div><p className="eyebrow">THE PERSON BEHIND THE PROJECTS</p><h2>Practical by approach.<br/>Curious by default.</h2><p>I’m Alvin, a B.Tech student at Thiagarajar College of Engineering, Madurai. I’m interested in web development, object-oriented programming, and databases—and in how they come together to solve a useful problem.</p><p>My projects have taken me from my own research frustrations to agricultural accessibility and product management workflows. The common thread is understanding the problem before reaching for the tools.</p><div className="about-links"><a href="https://github.com/AlvinAnto-M" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/alvin-anto-76a819325/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div></div><div className="skills-panel"><h3>What I work with</h3><div className="skill-row"><span>Foundations</span><p>Java · Object-oriented programming</p></div><div className="skill-row"><span>Web</span><p>React · Next.js · HTML · CSS · Express.js</p></div><div className="skill-row"><span>Data & AI projects</span><p>MySQL · Firebase · Genkit<br/>Python · FastAPI · Sentence Transformers</p></div><div className="skill-row"><span>Tools</span><p>Git · GitHub</p></div><p className="skills-note">Core skills and technologies used across my projects.</p></div></div></section>

      <section id="experience" className="container section experience-section"><div className="section-header"><div><p className="eyebrow">ALONG THE WAY</p><h2>Learning by doing.</h2></div><a className="text-link" href="/alvin-anto-resume.pdf" download>Download full résumé <Download size={16}/></a></div><div className="experience-grid"><div className="timeline"><article><p className="timeline-date">JUN — AUG 2026</p><h3>Student Intern</h3><p className="organization">Infosys Springboard · Remote</p><p>Contributed to AI PM Copilot in a distributed team, connecting customer feedback to product priorities, roadmaps, and requirements.</p></article><article><p className="timeline-date">2024 — 2028</p><h3>Bachelor of Technology</h3><p className="organization">Thiagarajar College of Engineering, Madurai</p><p>CGPA: <strong>8.79</strong> · Building a foundation in software development through coursework and practical projects.</p></article></div><div className="beyond-code"><h3>Beyond the code</h3><div><span className="small-icon"><Layers3 size={18}/></span><div><h4>IT Association · Office Bearer</h4><p>Coordinating technical workshops and events with faculty and students.</p></div></div><div><span className="small-icon"><CheckCircle2 size={18}/></span><div><h4>Youth Red Cross · Member</h4><p>Helped coordinate a blood donation camp through teamwork and event organization.</p></div></div><div className="certifications"><h4>Continued learning</h4><p>IBM · Generative AI Prompt Engineering Basics</p><p>Google · AI Essentials</p></div></div></div></section>

      <section id="contact" className="contact-section"><div className="container contact-inner"><div><p className="eyebrow">LET’S CONNECT</p><h2>A good conversation<br/>is a great place to start.</h2><p>Have an internship, a project, or a question about my work?<br/>I’d be happy to hear from you.</p><a className="email-link" href={'mailto:' + email}>{email}</a><div className="contact-actions"><button className="button primary" onClick={() => openContact()}><Mail size={17}/> Say hello</button><button className="button secondary" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Email copied' : 'Copy email'}</button></div><p className="copy-status" role="status">{copyError ? 'Please select and copy the email address above.' : copied ? 'Email address copied to your clipboard.' : ''}</p></div><div className="contact-note"><span className="brand">a<span>.</span></span><p>Thoughtful work.<br/>A willingness to learn.<br/>Something useful to build.</p><a href="/alvin-anto-resume.pdf" download>Get my résumé <Download size={16}/></a></div></div></section>
    </main>
    <footer className="container footer"><p>© {new Date().getFullYear()} Alvin Anto M</p><p>Built with curiosity. And a few browser tabs.</p><a href="#">Back to top</a></footer>

    <dialog ref={dialog} className="detail-dialog" aria-labelledby="dialog-title" onCancel={() => setActive(null)} onClick={e => { if (e.target === e.currentTarget) setActive(null); }}><div className="dialog-inner"><button className="close-dialog" onClick={() => setActive(null)} aria-label="Close details"><X size={22}/></button>{active === 'overview' ? <>
      <p className="eyebrow">THE 60-SECOND VERSION</p><h2 id="dialog-title">Hi, I’m Alvin.</h2><p className="dialog-lead">A B.Tech student who enjoys turning real problems into useful software.</p><div className="overview-facts"><div><strong>Thiagarajar College of Engineering</strong><span>2024–2028 · CGPA 8.79</span></div><div><strong>Infosys Springboard</strong><span>Student Intern · Jun–Aug 2026</span></div><div><strong>Web development & applied AI</strong><span>Java, React, databases, and AI-assisted workflows</span></div></div><h3>Three projects to know me by</h3><div className="overview-projects">{projects.map(p => <button key={p.id} onClick={() => openProject(p)}><span><strong>{p.name}</strong><span>{p.title}</span></span><ChevronRight size={20}/></button>)}</div><div className="dialog-actions"><a className="button primary" href="/alvin-anto-resume.pdf" download><Download size={16}/> Download résumé</a><button className="button secondary" onClick={() => openContact()}>Contact me</button></div>
    </> : active === 'contact' ? <>
      <p className="eyebrow">LET’S CONNECT</p><h2 id="dialog-title">Say hello, your way.</h2><p className="dialog-lead">Choose where you’d like to write your email. Your message opens as a draft for you to review and send.</p><div className="contact-details"><span>To</span><strong>{email}</strong><span>Subject</span><p>{contactSubject}</p></div><div className="email-options"><a className="button primary" href={gmailUrl} target="_blank" rel="noopener noreferrer"><Mail size={17}/> Open Gmail</a><a className="button secondary" href={outlookUrl} target="_blank" rel="noopener noreferrer">Open Outlook</a><a className="button secondary" href={'mailto:' + email + '?subject=' + encodeURIComponent(contactSubject)}>Use my email app</a><button className="button secondary" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Email copied' : 'Copy email address'}</button></div><p className="contact-help">Gmail and Outlook may ask you to sign in. If your email app doesn’t open, use a browser option or copy the address.</p><p role="status" className="contact-copy-status">{copyError ? 'You can select and copy the address above.' : copied ? 'Email address copied to your clipboard.' : ''}</p>
    </> : active ? <>
      <p className="eyebrow">{active.category}</p><h2 id="dialog-title">{active.name}</h2><p className="dialog-lead">{active.title}</p><div className="case-meta"><span>{active.context}</span><span>{active.date}</span></div><div className="case-content"><section><h3>The problem</h3><p>{active.problem}</p></section><section><h3>What we built</h3><p>{active.approach}</p></section><section><h3>My contribution</h3><p>{active.contribution}</p></section><section><h3>The principle behind it</h3><p>{active.takeaway}</p></section></div>
      <section className="walkthrough" aria-label="Sample project walkthrough"><div className="walkthrough-heading"><h3>Take a closer look</h3><span>Sample walkthrough · No live AI</span></div><div className="step-tabs" role="tablist" aria-label="Walkthrough steps">{active.walkthrough.map((s,i) => <button id={'step-tab-' + i} key={s.title} role="tab" aria-selected={step === i} aria-controls="step-panel" tabIndex={step === i ? 0 : -1} onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const next = (step + (e.key === 'ArrowRight' ? 1 : 2)) % 3; setStep(next); document.getElementById('step-tab-' + next)?.focus(); } }} onClick={() => setStep(i)}>{i + 1}<span>{['Input', 'Insight', 'Next step'][i]}</span></button>)}</div><div id="step-panel" role="tabpanel" aria-labelledby={'step-tab-' + step} className="step-panel"><h4>{active.walkthrough[step].title}</h4><p>{active.walkthrough[step].text}</p><ul>{active.walkthrough[step].items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul></div><div className="step-controls"><button aria-label="Previous walkthrough step" disabled={step === 0} onClick={() => setStep(step - 1)}><ChevronLeft size={18}/> Previous</button><span>{step + 1} of 3</span><button aria-label="Next walkthrough step" disabled={step === 2} onClick={() => setStep(step + 1)}>Next <ChevronRight size={18}/></button></div></section>
      <div className="dialog-actions">{active.live && <a className="button primary" href={active.live} target="_blank" rel="noreferrer">Open live project</a>}{active.github && <a className="button primary" href={active.github} target="_blank" rel="noreferrer"><Github size={16}/> View source</a>}<button className="button secondary" onClick={() => openContact('Let’s talk about ' + active.name)}>Ask me about this project</button></div>
    </> : null}</div></dialog>
  </>;
}
