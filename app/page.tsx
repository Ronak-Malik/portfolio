import Image from "next/image";
import { Fraunces, Inter } from "next/font/google";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

const ACCENT = "text-[#e2401c]";
const SERIF = "font-[family-name:var(--font-serif)]";
const LABEL = "uppercase tracking-[0.22em] text-[12px] text-[#7a756c]";

const LINKS = {
  github: "https://github.com/Ronak-Malik",
  linkedin: "https://www.linkedin.com/in/ronak-malik-047236285/",
  leetcode: "https://leetcode.com/u/Ronak_malik/",
  resume: "/ronak_malik-resume.pdf",
  email: "mailto:reeshumalik7@gmail.com",
};

const GithubIcon = ({ c = "w-4 h-4" }) => (
  <svg className={c} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
);
const LinkedinIcon = ({ c = "w-4 h-4" }) => (
  <svg className={c} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
);
const LeetcodeIcon = ({ c = "w-4 h-4" }) => (
  <svg className={c} viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114l5.313-5.693a.522.522 0 0 1 .744-.012l.012.012 6.32 6.196a1.38 1.38 0 0 0 1.954-.002 1.377 1.377 0 0 0 0-1.95l-6.321-6.196A1.372 1.372 0 0 0 13.483 0zm4.512 11.23a1.377 1.377 0 0 0-1.374 1.378 1.376 1.376 0 0 0 1.374 1.374h5.275a1.376 1.376 0 0 0 1.374-1.374 1.377 1.377 0 0 0-1.374-1.378h-5.275z" /></svg>
);
const ArrowDown = ({ c = "w-3.5 h-3.5" }) => (
  <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 7l10 10M17 8v9H8" /></svg>
);
const Arrow = ({ c = "w-3.5 h-3.5" }) => (
  <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M8 7h9v9" /></svg>
);

const projects = [
  { title: "AI Microservices Handler", desc: "An autonomous LangGraph multi-agent swarm acting as a CI/CD gateway. It intercepts GitHub PRs, analyzes microservice dependency graphs, and blocks breaking API changes by negotiating step-by-step migration blueprints, with stateful reflection loops via PostgreSQL checkpointing.", tech: ["FastAPI", "LangGraph", "Groq", "PostgreSQL", "GitHub API"], github: "https://github.com/Ronak-Malik/API-contract-negotiator", live: "https://drive.google.com/file/d/1UuLeHJ1RJPAI_5iZWyZ0TPHI8b_hlqqa/view" },
  { title: "enKrypt", desc: "A production-ready zero-knowledge whistleblower platform with 100% user anonymity and no IP logging. Uses Upstash Redis for strict rate limiting, Zod debouncing to cut redundant API calls by 70%, and Slack webhooks for admin workflow tracking.", tech: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Redis"], github: "https://github.com/Ronak-Malik/enKrypt", live: "https://enkrypt-secure.vercel.app/" },
  { title: "Leet'O Tracker AI", desc: "A full-stack platform that tracks LeetCode activity and delivers AI-generated insights by weekly email, with a 4-node LangGraph system (Database, Supervisor, Interview, Revision) and an interactive AI mentor with stateful memory.", tech: ["LangGraph", "FastAPI", "Next.js", "PostgreSQL", "n8n"], github: "https://github.com/Ronak-Malik/CodePilot-AI", live: "https://leetotracker.vercel.app/" },
  { title: "Multi-Agent Sales Assistant AI", desc: "A multi-agent system integrated into a sales tracking app. A supervisor agent routes work to General, Follow-Up, and Summary agents, with Redis caching to cut LLM latency and inference costs.", tech: ["Python", "FastAPI", "LangGraph", "LangChain", "Redis"], github: "https://github.com/Ronak-Malik/multiagent_sales_assistant-", live: null },
  { title: "MedQuery AI", desc: "An end-to-end multi-user RAG chatbot for medical reports with per-user FAISS vector isolation via NextAuth, eliminating cross-user data leakage. Reduced hallucinations by 40% with sub-2-second responses.", tech: ["LangChain", "FastAPI", "Next.js", "FAISS", "RAG"], github: "https://github.com/Ronak-Malik/medquery-ai", live: null },
  { title: "AutoApply-AI", desc: "A zero-touch job application agent that scans listings, handles redirects, and uses low-latency Groq (Llama 3) inference to parse forms across LinkedIn, Wellfound, Naukri and more, with persistent browser contexts to avoid repeated MFA.", tech: ["Python", "Playwright", "Groq LLM API"], github: "https://github.com/Ronak-Malik/autoApply", live: null },
];

const skills = [
  { t: "Languages", i: ["Java (DSA)", "Python", "TypeScript", "JavaScript", "SQL"] },
  { t: "Frontend", i: ["Next.js", "React.js", "Tailwind CSS", "Redux Toolkit", "ShadCN UI", "Zod Validation"] },
  { t: "Backend", i: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "NextAuth (OAuth)"] },
  { t: "Gen AI & Agentic AI", i: ["LangGraph", "LangChain", "RAG", "Multi-Agent Systems", "Hugging Face", "FAISS"] },
  { t: "Databases", i: ["MongoDB", "PostgreSQL", "Redis (Upstash)", "Mongoose", "Vector Databases"] },
  { t: "DevOps & Tools", i: ["Docker", "Git", "GitHub Actions (CI/CD)", "Postman", "Vercel", "n8n"] },
];

const nav = ["About", "Projects", "Skills", "Contact"];

const Eyebrow = ({ n, label }: { n: string; label: string }) => (
  <div className="flex items-center gap-4 border-b border-[#e3ded3] pb-4">
    <span className={`${ACCENT} text-[13px] font-semibold tracking-[0.2em]`}>{n}</span>
    <span className={LABEL}>{label}</span>
  </div>
);

export default function Portfolio() {
  return (
    <div className={`${serif.variable} ${sans.variable} min-h-screen bg-[#f3f0e9] text-[#161411] font-[family-name:var(--font-sans)] scroll-smooth`}>
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#f3f0e9]/90 backdrop-blur border-b border-[#e3ded3]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
          <a href="#" className={`${SERIF} font-semibold text-[22px] tracking-tight`}>Ronak Malik<span className={ACCENT}>.</span></a>
          <nav className="hidden md:flex gap-10">
            {nav.map((n, i) => (
              <a key={n} href={`#${n.toLowerCase()}`} className={`${LABEL} !text-[#4a463f] hover:text-[#e2401c] ${i === 0 ? "!text-[#e2401c]" : ""}`}>{n}</a>
            ))}
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className={`${LABEL} !text-[#4a463f] hover:text-[#e2401c] flex items-center gap-1.5`}>Resume <Arrow c="w-3 h-3" /></a>
          </nav>
          <div className="flex items-center gap-5">
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hidden sm:block text-[#4a463f] hover:text-[#e2401c]"><GithubIcon /></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hidden sm:block text-[#4a463f] hover:text-[#e2401c]"><LinkedinIcon /></a>
            <a href={LINKS.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="hidden sm:block text-[#4a463f] hover:text-[#e2401c]"><LeetcodeIcon /></a>
          </div>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-6 md:px-10">
        {/* HERO */}
        <section className="grid md:grid-cols-[1fr_340px] gap-12 pt-14 md:pt-10 pb-12 items-end">
          <div className="md:pb-6">
            <h1 className={`${SERIF} font-semibold tracking-[-0.03em] leading-[1.1] text-[clamp(30px,3.7vw,48px)]`}>
              <em className={`${ACCENT} font-medium`}>Software engineer:</em> I build the agents, the APIs, and the interfaces that bring them to life.
            </h1>
            <p className="mt-7 max-w-[520px] text-[16px] leading-[1.7] text-[#5d5850]">
              I'm Ronak, a final-year CS (AI &amp; ML) student who learns by shipping. I've built <span className="text-[#161411] font-bold">10+</span> full-stack and agentic AI applications from scratch, focusing on reliable system architecture and practical LLM workflows.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="bg-[#161411] text-white px-6 py-3.5 text-[14px] font-medium flex items-center gap-3">View selected work <ArrowDown /></a>
              <a href={LINKS.resume} download className="border border-[#cfc9bb] px-6 py-3.5 text-[14px] font-medium">Download Resume</a>
            </div>
          </div>
          <figure className="hidden md:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image src="/profile.jpeg" alt="Ronak Malik" fill priority sizes="340px" className="object-cover" />
            </div>
            <figcaption className={`${LABEL} mt-4 flex justify-between`}><span>Ronak Malik</span><span>Software Engineer</span></figcaption>
          </figure>
        </section>

        {/* ELSEWHERE */}
        <div className="border-t border-[#e3ded3] py-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] text-[#5d5850]">
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className={`${LABEL} !text-[#161411] hover:!text-[#e2401c] flex items-center gap-1.5`}>Resume <Arrow c="w-3 h-3" /></a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><GithubIcon /> GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><LinkedinIcon /> LinkedIn</a>
          <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><LeetcodeIcon /> LeetCode</a>
        </div>

        {/* ABOUT */}
        <section id="about" className="pt-24 pb-20 scroll-mt-20">
          <Eyebrow n="01" label="About" />
          <h2 className={`${SERIF} font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(28px,3.6vw,44px)] mt-14 max-w-[900px]`}>
            A software engineer who likes to <em className={`${ACCENT} font-medium`}>ship</em>.
          </h2>
          <div className="grid md:grid-cols-2 gap-16 mt-14">
            <div className="space-y-6 text-[17px] leading-[1.75] text-[#5d5850]">
              <p>I'm Ronak, an AI Engineer and Full-Stack Developer who loves turning ambitious ideas into working products. Over the last year I've built 10+ AI multi-agent systems and full-stack applications, shipped on Vercel, Render, Railway, and Hugging Face, taking ideas from scratch to production-ready MVPs.</p>
              <p>My work spans LLMs, multi-agent architectures, RAG, AI automation, backend systems, and modern full-stack development. I enjoy owning the whole journey, from architecture and backend infrastructure to AI orchestration and deployment.</p>
              <div className="pt-4">
                <div className={`${LABEL} mb-4`}>What I focus on</div>
                <div className="flex flex-wrap gap-2.5">
                  {["Agentic AI", "Generative AI", "MERN Stack", "Next.js"].map((t) => (
                    <span key={t} className="border border-[#cfc9bb] px-3.5 py-2 text-[13px]">{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <dl className="self-start">
              {[
                ["Role", "Software Engineer"],
                ["Focus", "Agentic AI & Full-stack"],
                ["Education", "B.Tech, CSE (AI & ML)"],
                ["University", "Dr. A.P.J. Abdul Kalam Technical University"],
                ["CGPA", "7.1 / 10 · 2023—2027"],
                ["Status", "Open to roles"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-[#e3ded3] last:border-b py-5">
                  <dt className={LABEL}>{k}</dt>
                  <dd className={`${SERIF} text-[17px] text-right`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20 scroll-mt-20">
          <Eyebrow n="02" label="Selected Work" />
          <h2 className={`${SERIF} font-semibold tracking-[-0.03em] text-[clamp(28px,3.6vw,44px)] mt-14`}>Things I've built.</h2>
          <div className="mt-14 border-t border-[#e3ded3]">
            {projects.map((p, i) => (
              <article key={p.title} className="group relative grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_auto] gap-4 md:gap-10 py-8 border-b border-[#e3ded3]">
                <div className="flex items-baseline gap-4">
                  <span className={`${ACCENT} text-[13px]`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`${SERIF} font-semibold text-[22px] tracking-tight leading-tight md:whitespace-nowrap`}>
                    <a href={p.github} target="_blank" rel="noreferrer" className="transition-colors group-hover:text-[#e2401c] after:absolute after:inset-0 after:content-['']">{p.title}</a>
                  </h3>
                </div>
                <p className="text-[15.5px] leading-[1.7] text-[#5d5850]">{p.desc}</p>
                <div className="relative z-10 flex md:flex-col md:items-end md:justify-between gap-4 md:min-w-[190px]">
                  <div className="flex flex-wrap md:justify-end gap-x-3 gap-y-1 text-[12px] text-[#8a857b]">
                    {p.tech.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <div className="flex gap-4 text-[#7a756c] ml-auto md:ml-0">
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#e2401c]"><GithubIcon c="w-[18px] h-[18px]" /></a>
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live" className="hover:text-[#e2401c]"><Arrow c="w-[18px] h-[18px]" /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-20 scroll-mt-20">
          <Eyebrow n="03" label="Skills" />
          <h2 className={`${SERIF} font-semibold tracking-[-0.03em] text-[clamp(28px,3.6vw,44px)] mt-14`}>The tools I work with.</h2>
          <div className="mt-14 border border-[#e3ded3] p-8 md:p-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {skills.map((s) => (
              <div key={s.t}>
                <h3 className={`${ACCENT} uppercase tracking-[0.18em] text-[12px] font-semibold mb-5`}>{s.t}</h3>
                <ul className={`${SERIF} space-y-2 text-[16px]`}>
                  {s.i.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pt-20 pb-24 scroll-mt-20">
          <Eyebrow n="04" label="Contact" />
          <h2 className={`${SERIF} font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(30px,4.4vw,52px)] mt-14 max-w-[800px]`}>
            Let's make something <em className={`${ACCENT} font-medium`}>worth using</em>.
          </h2>
          <a href={LINKS.email} className={`${SERIF} text-[#161411] hover:text-[#e2401c] transition-colors text-[clamp(22px,3.5vw,38px)] mt-10 inline-flex items-center gap-4 break-all`}>
            reeshumalik7@gmail.com <Arrow c="w-6 h-6 shrink-0" />
          </a>
          <div>
            <a href="tel:+919548354477" className={`${SERIF} text-[#161411] hover:text-[#e2401c] transition-colors text-[clamp(18px,2.4vw,26px)] mt-3 inline-block`}>+91 9548354477</a>
          </div>
          <div className="mt-14 border-t border-[#e3ded3] pt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] text-[#4a463f]">
            <span className={LABEL}>Open to new opportunities</span>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><GithubIcon /> GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><LinkedinIcon /> LinkedIn</a>
            <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#e2401c]"><LeetcodeIcon /> LeetCode</a>
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className="hover:text-[#e2401c]">Resume</a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#e3ded3]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-10 grid md:grid-cols-3 gap-6 items-center">
          <p className="text-[14px] text-[#7a756c]"><span className={`${SERIF} text-[#161411] text-[17px] font-medium`}>Ronak Malik.</span> Software engineer who likes building useful things.</p>
          <nav className="flex gap-6 md:justify-center">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className={`${LABEL} !text-[#4a463f] hover:text-[#e2401c]`}>{n}</a>)}
          </nav>
          <div className="flex items-center gap-5 md:justify-end text-[#4a463f]">
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#e2401c]"><GithubIcon /></a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#e2401c]"><LinkedinIcon /></a>
            <a href={LINKS.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="hover:text-[#e2401c]"><LeetcodeIcon /></a>
            <a href="#" className={`${LABEL} !text-[#4a463f] hover:text-[#e2401c]`}>Top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}