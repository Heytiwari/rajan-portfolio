import { useEffect, useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  ExternalLink,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  GitFork,
  Star,
  MapPin,
  Download,
  ChevronRight
} from "lucide-react";

const GITHUB_USERNAME = "Heytiwari";
const GITHUB_URL = "https://github.com/Heytiwari";
const LINKEDIN_URL = "https://www.linkedin.com/in/rajan-kumar-tiwari-740644349/";
const MEDINOVA_URL = "https://medinovahospital-chi.vercel.app/";

const skills = ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS", "Git", "GitHub", "React.js"];

const featuredProjects = [
  {
    name: "Medinova Hospital",
    type: "Responsive healthcare website",
    description: "A hospital website built with Bootstrap, focused on a clean layout, responsive sections and accessible user experience.",
    tags: ["HTML", "CSS", "Bootstrap"],
    live: MEDINOVA_URL,
    repo: "https://github.com/Heytiwari/medinova_with_bootstrap",
    mark: "M",
  },
  {
    name: "Coffee Solutions",
    type: "Frontend website project",
    description: "A frontend practice project showcasing page layout, visual hierarchy and responsive interface development.",
    tags: ["HTML", "CSS", "JavaScript"],
    mark: "C",
  },

];

const navItems = ["Home", "About", "Projects", "Skills", "GitHub", "Contact"];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-9 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-sky-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 leading-7 text-slate-400">{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [repos, setRepos] = useState([]);
  const [repoStatus, setRepoStatus] = useState("loading");

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`)
      .then((response) => {
        if (!response.ok) throw new Error("GitHub API request failed");
        return response.json();
      })
      .then((data) => {
        setRepos(data.filter((repo) => !repo.fork).slice(0, 4));
        setRepoStatus("ready");
      })
      .catch(() => setRepoStatus("error"));
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="grid-bg relative min-h-screen overflow-hidden">
      <div className="orb absolute -left-40 top-32 h-80 w-80 rounded-full bg-blue-600" />
      <div className="orb absolute -right-36 top-[28rem] h-96 w-96 rounded-full bg-indigo-600" />

      <header className="sticky top-0 z-50 border-b border-white/[.06] bg-[#070b16]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300"><Code2 size={22} /></span>
            <span className="text-sm font-bold tracking-tight sm:text-base">Rajan <span className="text-sky-400">Tiwari</span></span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-sky-300">{item}</a>)}
          </nav>

          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-sky-400/40 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/10 md:flex">
            Let's connect <ArrowUpRight size={16} />
          </a>

          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-[#0a1020] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">{navItems.map((item) => <a key={item} onClick={closeMenu} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300">{item}</a>)}</div>
        </nav>}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 lg:px-8">
        <section id="home" className="section-anchor grid min-h-[650px] items-center gap-12 py-20 md:grid-cols-[1.1fr_.9fr] md:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] px-4 py-2 text-sm text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /> Frontend Developer
            </div>
            <p className="mb-2 text-lg text-slate-300">Hi, I'm</p>
            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">Rajan Kumar <span className="text-gradient">Tiwari</span></h1>
            <h2 className="mt-5 text-xl font-semibold text-slate-200 sm:text-2xl">Aspiring Full Stack Developer</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              I build modern, responsive and user-friendly web experiences. Currently learning, building projects and growing one step at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-6 py-3 font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300">
                <FontAwesomeIcon icon={faLinkedin} /> Connect on LinkedIn
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind", "GitHub"].map((skill) => <span key={skill} className="rounded-lg border border-white/10 bg-white/[.035] px-3 py-2 text-xs font-medium text-slate-300">{skill}</span>)}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[410px]">
            <div className="absolute inset-8 rounded-[2.5rem] bg-gradient-to-br from-sky-500/40 to-indigo-600/30 blur-3xl" />
            <div className="glass blue-glow relative overflow-hidden rounded-[2rem] p-3">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-sky-400/10 blur-2xl" />
              <img src="/rajan-profile.webp" alt="Rajan Kumar Tiwari" className="relative aspect-[4/5] w-full rounded-[1.45rem] object-cover object-top" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#07101f]/80 p-4 backdrop-blur-xl">
                <p className="text-sm font-semibold text-white">Believe in Yourself</p>
                <p className="mt-1 text-xs text-slate-400">Keep learning. Keep building. Never give up.</p>
              </div>
            </div>
            <div className="glass absolute -left-8 top-14 hidden rounded-2xl px-4 py-3 sm:block">
              <Code2 className="text-sky-300" size={22} />
              <p className="mt-1 text-xs text-slate-300">Clean code</p>
            </div>
            <div className="glass absolute -right-7 bottom-24 hidden rounded-2xl px-4 py-3 sm:block">
              <Sparkles className="text-sky-300" size={22} />
              <p className="mt-1 text-xs text-slate-300">Always learning</p>
            </div>
          </div>
        </section>

        <section id="about" className="section-anchor py-20">
          <SectionTitle eyebrow="A little about me" title="Turning curiosity into code." description="I enjoy learning how the web works and turning ideas into practical, responsive interfaces." />
          <div className="grid gap-5 md:grid-cols-[1.3fr_.7fr]">
            <div className="glass rounded-3xl p-7 sm:p-8">
              <p className="leading-8 text-slate-300">
                I'm a BCA graduate from <span className="font-semibold text-white">Manipal University Jaipur</span> and currently developing my software skills at <span className="font-semibold text-white">Red & White Multimedia Education</span>. Before moving towards software development, I gained over four years of professional experience as a Dispatch Supervisor.
              </p>
              <p className="mt-4 leading-8 text-slate-400">
                I bring a disciplined, detail-oriented approach to my work and enjoy solving problems through consistent practice. My current focus is strengthening JavaScript and frontend development while progressing towards full-stack development.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1">
              <div className="glass rounded-3xl p-6"><GraduationCap className="mb-4 text-sky-300" size={26} /><p className="text-sm text-slate-400">Education</p><p className="mt-1 font-semibold text-white">BCA Graduate</p><p className="text-sm text-slate-400">Manipal University Jaipur</p></div>
              <div className="glass rounded-3xl p-6"><BriefcaseBusiness className="mb-4 text-sky-300" size={26} /><p className="text-sm text-slate-400">Professional experience</p><p className="mt-1 font-semibold text-white">4+ years</p><p className="text-sm text-slate-400">Dispatch Supervision</p></div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-anchor py-20">
          <SectionTitle eyebrow="Selected work" title="Projects I've worked on." description="A few projects that reflect my learning, practice and hands-on development experience." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => <article key={project.name} className="glass group flex flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30">
              <div className="mb-6 flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-400/10 text-xl font-bold text-sky-300">{project.mark}</div>
                <div className="flex gap-2">
                  {project.repo && <a aria-label={`Source code for ${project.name}`} href={project.repo} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-slate-400 hover:text-sky-300"><FontAwesomeIcon icon={faGithub} /></a>}
                  {project.live && <a aria-label={`Live demo for ${project.name}`} href={project.live} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-slate-400 hover:text-sky-300"><ExternalLink size={17} /></a>}
                </div>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">{project.type}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{project.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-md bg-white/[.06] px-2.5 py-1.5 text-xs text-slate-300">{tag}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section id="skills" className="section-anchor py-20">
          <SectionTitle eyebrow="What I work with" title="Skills & technologies." description="Tools and technologies I'm using in my learning and project work." />
          <div className="glass flex flex-wrap gap-3 rounded-3xl p-6 sm:p-8">
            {skills.map((skill, index) => <div key={skill} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.035] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-sky-400" /><span className="text-sm font-medium text-slate-200">{skill}</span>
            </div>)}
          </div>
        </section>

        <section id="github" className="section-anchor py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionTitle eyebrow="Open source & practice" title="Latest GitHub repositories." description="A live snapshot of my recent public repositories from GitHub." />
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-white">View GitHub profile <ArrowUpRight size={16} /></a>
          </div>
          {repoStatus === "loading" && <div className="glass rounded-2xl p-6 text-sm text-slate-400">Loading public repositories…</div>}
          {repoStatus === "error" && <div className="glass rounded-2xl p-6 text-sm text-slate-400">GitHub repositories couldn't be loaded right now. Visit my GitHub profile to explore my work.</div>}
          {repoStatus === "ready" && repos.length === 0 && <div className="glass rounded-2xl p-6 text-sm text-slate-400">No public repositories found yet. Visit my GitHub profile to explore my work.</div>}
          {repoStatus === "ready" && repos.length > 0 && <div className="grid gap-4 md:grid-cols-2">
            {repos.map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-sky-400/30">
              <div className="flex items-start justify-between gap-3"><h3 className="font-semibold text-white">{repo.name}</h3><ArrowUpRight size={17} className="shrink-0 text-sky-300" /></div>
              <p className="mt-2 min-h-10 text-sm leading-6 text-slate-400">{repo.description || "A public repository from my development journey."}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                {repo.language && <span>{repo.language}</span>}
                <span className="inline-flex items-center gap-1"><Star size={13} /> {repo.stargazers_count}</span>
                <span className="inline-flex items-center gap-1"><GitFork size={13} /> {repo.forks_count}</span>
              </div>
            </a>)}
          </div>}
        </section>

        <section id="contact" className="section-anchor py-20">
          <div className="glass blue-glow relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
            <div className="orb absolute -right-10 -top-20 h-64 w-64 rounded-full bg-sky-500" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-sky-400">Let's connect</p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Have a project or opportunity in mind?</h2>
              <p className="mt-4 leading-7 text-slate-400">I'm always open to connecting with developers, recruiters and people who enjoy building useful things with technology.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"><FontAwesomeIcon icon={faLinkedin} /> Connect on LinkedIn</a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-400/50"><FontAwesomeIcon icon={faGithub} /> Follow on GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[.07] px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Rajan Kumar Tiwari. Built with React & Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-sky-300"><FontAwesomeIcon icon={faGithub} /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-sky-300"><FontAwesomeIcon icon={faLinkedin} /></a>
            <a href="#home" className="hover:text-sky-300">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
