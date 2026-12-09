import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import {
  ArrowRight, ArrowUpRight, Menu, X, Code2, Home, UserRound,
  BriefcaseBusiness, Layers3, Wrench, GraduationCap, BookOpen,
  MessageCircle, Mail, MapPin, ExternalLink,
  CheckCircle2, MonitorSmartphone, Palette, Search, ChevronDown,
  Download, Sparkles, Terminal, Globe, FileCode2
} from "lucide-react";

const GITHUB_URL = "https://github.com/Heytiwari";
const LINKEDIN_URL = "https://www.linkedin.com/in/rajan-kumar-tiwari-740644349/";
const EMAIL = "hellotiwari94@gmail.com";
const MEDINOVA_URL = "https://medinovahospital-chi.vercel.app/";

const navItems = [
  ["Home", "/", Home],
  ["About", "/about", UserRound],
  ["Experience", "/experience", BriefcaseBusiness],
  ["Services", "/services", Wrench],
  ["Skills", "/skills", Layers3],
  ["Projects", "/projects", Code2],
  ["Blog", "/blog", BookOpen],
  ["FAQ", "/faq", MessageCircle],
  ["Contact", "/contact", Mail],
];

const projects = [
  {
    name: "Medinova Hospital",
    category: "Healthcare Website",
    description: "A responsive healthcare website with service sections, clear content hierarchy and an appointment-focused user experience.",
    tags: ["HTML5", "CSS3", "Bootstrap"],
    live: MEDINOVA_URL,
    repo: "https://github.com/Heytiwari/medinova_with_bootstrap",
    mark: "M",
    featured: true,
  },
  {
    name: "Tailwind-Xplosion",
    category: "Frontend Practice",
    description: "A modern responsive UI practice project focused on Tailwind CSS, layout composition and polished interface details.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    repo: "https://github.com/Heytiwari/Tailwind-Xplosion",
    mark: "T",
  },
  {
    name: "Frontend Practice",
    category: "Learning Collection",
    description: "A collection of hands-on frontend exercises and interface experiments created while strengthening web development fundamentals.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    repo: GITHUB_URL,
    mark: "F",
  },
];

const skillGroups = [
  { title: "Frontend", intro: "Building responsive and accessible interfaces.", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Tailwind CSS"] },
  { title: "Tools & workflow", intro: "Tools used in day-to-day development.", skills: ["Git", "GitHub", "VS Code", "Vercel", "npm"] },
  { title: "Currently learning", intro: "Growing towards full-stack development.", skills: ["Node.js", "Express.js", "MongoDB"] },
];

const faqs = [
  ["What kind of developer are you?", "I am a frontend developer and an aspiring full-stack developer, focused on building responsive, user-friendly web experiences."],
  ["Which technologies do you work with?", "My current frontend toolkit includes HTML, CSS, JavaScript, React, Bootstrap and Tailwind CSS. I am learning Node.js, Express.js and MongoDB."],
  ["Are you open to opportunities?", "Yes. I am interested in entry-level software development opportunities where I can contribute, learn and grow."],
  ["Where can I see your projects?", "Visit the Projects page for selected work, live previews where available and links to GitHub repositories."],
];

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path || "/";
}


function PageLink({ to, children, className = "", onClick, ...props }) {
  const handleClick = (e) => {
    if (
      e.button !== 0 ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    e.preventDefault();

    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));

    onClick?.();
  };

  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}


function ButtonLink({ to, children, secondary = false }) {
  return <PageLink to={to} className={`button ${secondary ? "button-secondary" : "button-primary"}`}>{children}</PageLink>;
}

function SectionIntro({ eyebrow, title, description }) {
  return <div className="section-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

function SiteHeader({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return <header className="site-header">
    <div className="container nav-wrap">
      <PageLink to="/" className="brand"><span className="brand-mark"><Code2 size={20} /></span><span>RAJAN<span className="brand-accent">.</span></span></PageLink>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? "nav-open" : ""}`}>
        {navItems.map(([label, href]) => <PageLink key={href} to={href} className={path === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</PageLink>)}
      </nav>
      <PageLink to="/contact" className="nav-cta">Let's talk <ArrowUpRight size={16} /></PageLink>
    </div>
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-top">
    <div><PageLink to="/" className="brand"><span className="brand-mark"><Code2 size={19} /></span><span>RAJAN<span className="brand-accent">.</span></span></PageLink><p>Building thoughtful digital experiences, one project at a time.</p></div>
    <div className="footer-links"><PageLink to="/projects">Projects</PageLink><PageLink to="/about">About</PageLink><PageLink to="/contact">Contact</PageLink><a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></div>
    <div className="footer-social"><a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Rajan Kumar Tiwari</span><span>Designed & built with React</span></div></footer>;
}

function ProjectCard({ project }) {
  return <article className="project-card glass-card">
    <div className={`project-art ${project.featured ? "project-art-featured" : ""}`}><div className="art-top"><span className="art-window"><i /><i /><i /></span><span className="art-category">{project.category}</span></div><div className="art-letter">{project.mark}</div><span className="art-caption">SELECTED WORK / 0{projects.indexOf(project) + 1}</span></div>
    <div className="project-info"><div className="project-title"><h3>{project.name}</h3><ArrowUpRight size={19} /></div><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14} /></a>}<a href={project.repo} target="_blank" rel="noreferrer">Source code <FontAwesomeIcon icon={faGithub} /></a></div></div>
  </article>;
}

function HomePage() {
  const [role, setRole] = useState("");
  const roles = ["Frontend Developer", "React.js Developer in progress", "Aspiring Full Stack Developer"];
  useEffect(() => {
    let r = 0, c = 0, deleting = false, timer;
    const tick = () => {
      const word = roles[r];
      c += deleting ? -1 : 1;
      setRole(word.slice(0, c));
      if (!deleting && c === word.length) { deleting = true; timer = setTimeout(tick, 1250); return; }
      if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
      timer = setTimeout(tick, deleting ? 38 : 72);
    };
    timer = setTimeout(tick, 250);
    return () => clearTimeout(timer);
  }, []);
  return <>
    <section className="hero-section"><div className="hero-grid-bg" /><div className="container hero-layout">
      <div className="hero-copy"><div className="availability"><span /> OPEN TO OPPORTUNITIES</div><p className="hero-kicker">HELLO, I'M RAJAN KUMAR TIWARI</p><h1>I build digital<br /><span className="gradient-text">experiences.</span></h1><div className="role-line">{role}<span className="typing-caret">|</span></div><p className="hero-description">I turn ideas into responsive, user-friendly websites. I enjoy solving UI challenges, learning modern technologies and building projects that make the web easier to use.</p><div className="hero-actions"><ButtonLink to="/projects">Explore my work <ArrowRight size={17} /></ButtonLink><ButtonLink to="/contact" secondary>Get in touch <ArrowUpRight size={17} /></ButtonLink></div><div className="hero-social"><span>FOLLOW MY JOURNEY</span><a href={GITHUB_URL} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGithub} /></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faLinkedin} /></a></div></div>
      <div className="hero-visual"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="portrait-frame"><div className="portrait-top"><span /><span /><span /><small>PROFILE / RAJAN</small></div><img src="/rajan-profile.webp" alt="Rajan Kumar Tiwari" /><div className="portrait-bottom"><div><strong>Rajan Kumar Tiwari</strong><span>Frontend Developer</span></div><Code2 size={22} /></div></div><div className="float-chip chip-code"><Terminal size={17} /> Clean code</div><div className="float-chip chip-react"><Sparkles size={17} /> Always learning</div></div>
    </div><div className="container hero-foot"><span>BASED IN INDIA</span><span>SCROLL TO EXPLORE ↓</span></div></section>
    <section className="section-block"><div className="container split-intro"><div><span className="eyebrow">A LITTLE ABOUT ME</span><h2>Curiosity drives<br />my <span className="gradient-text">growth.</span></h2></div><div><p>I am a BCA graduate building my career in software development. My professional background in dispatch supervision taught me discipline, communication and ownership—skills I now bring into every development project.</p><PageLink to="/about" className="text-action">More about me <ArrowUpRight size={16} /></PageLink></div></div></section>
    <section className="section-block section-muted"><div className="container"><div className="section-topline"><div><span className="eyebrow">RECENT WORK</span><h2>Selected <span className="gradient-text">projects.</span></h2></div><PageLink to="/projects" className="text-action">View all projects <ArrowUpRight size={16} /></PageLink></div><div className="project-grid">{projects.slice(0, 2).map(p => <ProjectCard key={p.name} project={p} />)}</div></div></section>
    <section className="cta-section"><div className="container cta-panel"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's create something<br /><span className="gradient-text">meaningful.</span></h2></div><ButtonLink to="/contact">Start a conversation <ArrowUpRight size={17} /></ButtonLink></div></section>
  </>;
}

function AboutPage() {
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="WHO I AM" title={<>A little more<br /><span className="gradient-text">about me.</span></>} description="My background, the way I approach work and what motivates me to keep learning." /><div className="about-layout"><div className="about-photo glass-card"><img src="/rajan-profile.webp" alt="Rajan Kumar Tiwari" /><div className="photo-caption"><span>RAJAN KUMAR TIWARI</span><span>DEVELOPER / INDIA</span></div></div><div className="about-copy"><span className="eyebrow">MY STORY</span><h2>From operations to<br />building for the web.</h2><p>I am a BCA graduate from <strong>Manipal University Jaipur</strong> and currently strengthening my software development skills at <strong>Red & White Multimedia Education</strong>.</p><p>Before moving towards software development, I gained over four years of professional experience as a Dispatch Supervisor. That role helped me build communication, teamwork, leadership, problem-solving and time-management skills.</p><p>Today, I focus on frontend development, responsive layouts and creating clear user experiences. I am improving my JavaScript and React.js skills while progressing towards full-stack development.</p><div className="about-facts"><div><strong>BCA</strong><span>Graduate</span></div><div><strong>4+ Years</strong><span>Professional experience</span></div><div><strong>Always</strong><span>Learning mindset</span></div></div><ButtonLink to="/contact">Let's connect <ArrowUpRight size={16} /></ButtonLink></div></div></div></main>;
}

function ExperiencePage() {
  const items = [
    { type: "PROFESSIONAL EXPERIENCE", title: "Dispatch Supervisor", place: "Professional experience", desc: "Over four years of experience supporting dispatch operations, coordinating tasks, communicating with teams and working to meet deadlines.", icon: BriefcaseBusiness },
    { type: "EDUCATION", title: "Bachelor of Computer Applications (BCA)", place: "Manipal University Jaipur", desc: "Completed undergraduate study in computer applications and developed a foundation for a career in software development.", icon: GraduationCap },
    { type: "PROFESSIONAL TRAINING", title: "Software Development", place: "Red & White Multimedia Education", desc: "Currently developing practical skills in frontend technologies and progressing towards full-stack development.", icon: Code2 },
  ];
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="MY JOURNEY" title={<>Experience &<br /><span className="gradient-text">education.</span></>} description="A combination of professional experience, formal education and ongoing technical learning." /><div className="timeline">{items.map((item, i) => { const Icon = item.icon; return <article className="timeline-card glass-card" key={item.title}><div className="timeline-number">0{i + 1}</div><div className="timeline-icon"><Icon size={22} /></div><div className="timeline-content"><span className="eyebrow">{item.type}</span><h2>{item.title}</h2><h3>{item.place}</h3><p>{item.desc}</p></div></article> })}</div><div className="note-panel"><CheckCircle2 size={19} /><p>My next step is to apply my growing development skills in a collaborative software team and keep learning through real-world work.</p></div></div></main>;
}

function ServicesPage() {
  const services = [
    [MonitorSmartphone, "Responsive website development", "Building layouts that adapt cleanly across desktop, tablet and mobile screens."],
    [Palette, "Frontend UI implementation", "Turning design ideas into structured interfaces with attention to spacing, typography and usability."],
    [FileCode2, "Website improvements", "Helping refine existing frontend pages, fix layout issues and improve consistency."],
    [Code2, "React-based interfaces", "Creating component-based user interfaces while continuing to deepen my React skills."],
    [Globe, "Landing pages", "Developing focused landing pages that communicate a service or product clearly."],
    [Search, "Learning-focused collaboration", "Working with a team, receiving feedback and improving through practical development tasks."],
  ];
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="WHAT I DO" title={<>Skills into<br /><span className="gradient-text">solutions.</span></>} description="Areas where I can contribute as a developing frontend professional. I am always transparent about my current experience and continue to grow with each project." /><div className="service-grid">{services.map(([Icon, title, desc], i) => <article className="service-card glass-card" key={title}><div className="service-icon"><Icon size={23} /></div><span className="service-index">0{i + 1}</span><h2>{title}</h2><p>{desc}</p></article>)}</div><div className="cta-strip"><div><h2>Have a requirement?</h2><p>Let's discuss the goals and see how I can help.</p></div><ButtonLink to="/contact">Contact me <ArrowUpRight size={16} /></ButtonLink></div></div></main>;
}

function SkillsPage() {
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="MY TOOLKIT" title={<>Technologies I<br /><span className="gradient-text">work with.</span></>} description="My current technical toolkit, tools and technologies I am actively learning." /><div className="skill-groups">{skillGroups.map((group, i) => <section className="skill-group glass-card" key={group.title}><div className="skill-group-head"><span>0{i + 1}</span><div><h2>{group.title}</h2><p>{group.intro}</p></div></div><div className="skill-pills">{group.skills.map(skill => <span key={skill}><CheckCircle2 size={15} />{skill}</span>)}</div></section>)}</div><p className="skills-footnote"><Sparkles size={17} /> Skill levels grow through consistent practice and real project work.</p></div></main>;
}

function ProjectsPage() {
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="PORTFOLIO" title={<>Selected<br /><span className="gradient-text">projects.</span></>} description="A selection of my web development work and hands-on learning projects. Open a live preview or explore the source code." /><div className="project-grid project-grid-all">{projects.map(p => <ProjectCard key={p.name} project={p} />)}</div><div className="github-callout glass-card"><div className="github-callout-icon"><FontAwesomeIcon icon={faGithub} /></div><div><h2>Explore more on GitHub</h2><p>Visit my GitHub profile to see repositories and ongoing practice work.</p></div><a href={GITHUB_URL} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a></div></div></main>;
}

function BlogPage() {
  const topics = [
    ["JavaScript fundamentals", "Notes and practice around functions, arrays, loops, objects and problem-solving."],
    ["Frontend development", "Learning responsive layouts, reusable components and practical UI implementation."],
    ["My developer journey", "Reflections on consistent practice, project building and moving towards full-stack development."],
  ];
  return <main className="page-main"><div className="container"><SectionIntro eyebrow="LEARNING JOURNAL" title={<>Learning in<br /><span className="gradient-text">public.</span></>} description="Topics I am learning and documenting as I grow as a developer. These are learning areas, not a list of published articles." /><div className="journal-grid">{topics.map(([title, desc], i) => <article className="journal-card glass-card" key={title}><div className="journal-top"><BookOpen size={22} /><span>TOPIC 0{i + 1}</span></div><h2>{title}</h2><p>{desc}</p><span className="journal-status">CURRENT LEARNING</span></article>)}</div><div className="note-panel"><Sparkles size={19} /><p>I am working on building a consistent habit of sharing useful notes and project learnings. More detailed posts will be added here as they are published.</p></div></div></main>;
}

function FaqPage() {
  const [expanded, setExpanded] = useState(0);
  return <main className="page-main"><div className="container faq-container"><SectionIntro eyebrow="GOOD TO KNOW" title={<>Frequently asked<br /><span className="gradient-text">questions.</span></>} description="A few quick answers about my skills, work and current career goals." /><div className="faq-list">{faqs.map(([q, a], i) => <article className={`faq-item glass-card ${expanded === i ? "faq-expanded" : ""}`} key={q}><button onClick={() => setExpanded(expanded === i ? -1 : i)}><span><small>0{i + 1}</small>{q}</span><ChevronDown size={19} /></button>{expanded === i && <p>{a}</p>}</article>)}</div></div></main>;
}


function ContactPage() {
  const [showForm, setShowForm] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: e.target.name.value,
          email: e.target.email.value,
          subject: e.target.subject.value,
          message: e.target.message.value,
          _subject: "New Portfolio Contact Message"
        })
      });

      if (!response.ok) throw new Error("Message could not be sent.");

      setSubmitted(true);
      e.target.reset();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="page-main">
      <div className="container">
        <SectionIntro
          eyebrow="LET'S CONNECT"
          title={<>Have a good idea?<br /><span className="gradient-text">Let's talk.</span></>}
          description="I am interested in entry-level software development opportunities, collaboration and meaningful projects."
        />

        <div className="contact-layout">
          <div className="contact-copy">
            <h2>Start a conversation.</h2>
            <p>
              Whether you have an opportunity, a project idea or simply want
              to connect, feel free to reach out through any of the channels below.
            </p>

            <button
              type="button"
              className="contact-method glass-card"
              onClick={() => {
                setShowForm(true);
                setSubmitted(false);
                setError("");
              }}
            >
              <span className="contact-method-icon"><Mail size={20} /></span>
              <span>
                <small>EMAIL ME</small>
                <strong>{EMAIL}</strong>
              </span>
              <ArrowUpRight size={18} />
            </button>

            <a className="contact-method glass-card" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <span className="contact-method-icon"><FontAwesomeIcon icon={faLinkedin} /></span>
              <span>
                <small>CONNECT ON LINKEDIN</small>
                <strong>Rajan Kumar Tiwari</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>

            <a className="contact-method glass-card" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <span className="contact-method-icon"><FontAwesomeIcon icon={faGithub} /></span>
              <span>
                <small>EXPLORE MY CODE</small>
                <strong>github.com/Heytiwari</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-side glass-card">
            <div className="contact-orb" />
            <span className="eyebrow">CURRENTLY</span>
            <h2>Open to learning, contributing and growing.</h2>
            <p>Looking forward to connecting with people and teams working on useful digital products.</p>
            <div className="contact-location"><MapPin size={17} /> India</div>
            <div className="contact-status"><span /> Open to opportunities</div>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="contact-modal-overlay" onClick={() => setShowForm(false)}>
          <div
            className="contact-modal glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="contact-modal-close"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={22} />
            </button>

            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={48} />
                <h2>Message Sent!</h2>
                <p>Thank you for contacting me. I'll get back to you soon.</p>
                <button className="nav-cta" onClick={() => setShowForm(false)}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">GET IN TOUCH</span>
                <h2>Send Me a Message</h2>
                <p>Fill in your details and I'll get back to you.</p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <label>Your Name</label>
                  <input name="name" type="text" placeholder="Enter your full name" required />

                  <label>Your Email</label>
                  <input name="email" type="email" placeholder="Enter your email address" required />

                  <label>Subject</label>
                  <input name="subject" type="text" placeholder="Enter subject" required />

                  <label>Message</label>
                  <textarea name="message" rows="5" placeholder="Write your message..." required />

                  {error && <p className="contact-error">{error}</p>}

                  <button type="submit" className="nav-cta" disabled={sending}>
                    {sending ? "Sending..." : "Send Message"}
                    <ArrowUpRight size={17} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}


function NotFoundPage() {
  return <main className="page-main"><div className="container not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Looks like this page<br /><span className="gradient-text">isn't here.</span></h1><ButtonLink to="/">Back to home <ArrowRight size={16} /></ButtonLink></div></main>;
}

const pageMap = {
  "/": HomePage, "/about": AboutPage, "/experience": ExperiencePage,
  "/services": ServicesPage, "/skills": SkillsPage, "/projects": ProjectsPage,
  "/blog": BlogPage, "/faq": FaqPage, "/contact": ContactPage,
};


export default function App() {
  const [path, setPath] = useState(currentPath());

  useEffect(() => {
    const handlePopState = () => {
      setPath(currentPath());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const Page = pageMap[path] || NotFoundPage;

  useEffect(() => {
    const titles = {
      "/": "Rajan Kumar Tiwari | Frontend Developer",
      "/about": "About | Rajan Kumar Tiwari",
      "/experience": "Experience | Rajan Kumar Tiwari",
      "/services": "Services | Rajan Kumar Tiwari",
      "/skills": "Skills | Rajan Kumar Tiwari",
      "/projects": "Projects | Rajan Kumar Tiwari",
      "/blog": "Learning Journal | Rajan Kumar Tiwari",
      "/faq": "FAQ | Rajan Kumar Tiwari",
      "/contact": "Contact | Rajan Kumar Tiwari"
    };

    document.title = titles[path] || "Page Not Found | Rajan Kumar Tiwari";
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <div className="site-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <SiteHeader path={path} />
      <Page />
      <SiteFooter />
    </div>
  );
}
