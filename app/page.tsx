"use client";

import React, { useState } from 'react';
import Image from 'next/image';

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const projects = [
    {
      id: "enkrypt",
      title: "enKrypt",
      tech: "Next.js, TypeScript, MongoDB, NextAuth, Upstash Redis",
      github: "https://github.com/Ronak-Malik/enKrypt",
      live: "https://enkrypt-secure.vercel.app/",
      shortDesc: "Zero-knowledge whistleblower platform ensuring 100% user anonymity.",
      overview: "A production-ready platform that strips IP logging entirely, relying on mathematical Tracking IDs for secure status updates.",
      features: [
        "100% user anonymity with zero IP logging",
        "Upstash Redis for strict server-side rate limiting",
        "Zod debouncing to reduce redundant API calls by 70%",
        "Slack webhook integration for admin workflow tracking"
      ]
    },
    {
      id: "leeto",
      title: "Leet'O Tracker AI",
      tech: "LangGraph, FastAPI, Next.js, PostgreSQL, n8n",
      github: "https://github.com/Ronak-Malik/CodePilot-AI",
      live: "https://leetotracker.vercel.app/",
      shortDesc: "Automates the coding feedback loop with AI-generated insights and tracking.",
      overview: "A full-stack platform that tracks LeetCode activity, analyzes user performance, and delivers automated AI-generated insights to help developers improve consistently.",
      features: [
        "4-node LangGraph system (Database, Supervisor, Interview, Revision)",
        "Workflow-based automation using n8n and LeetCode GraphQL",
        "Automated weekly email reports via PostgreSQL & MongoDB",
        "Interactive AI mentor with stateful memory management"
      ]
    },
    {
      id: "sales-assistant",
      title: "Multi-Agent Sales Assistant AI",
      tech: "Python, FastAPI, LangGraph, LangChain, Redis",
      github: "https://github.com/Ronak-Malik/multiagent_sales_assistant-",
      live: null,
      shortDesc: "Intelligent multi-agent system assisting sales reps with notes, summaries, and follow-ups.",
      overview: "Integrated into a sales tracking application, this system automates note analysis, generates visit summaries, and provides intelligent follow-up recommendations.",
      features: [
        "Supervisor Agent for intelligent multi-agent routing",
        "Specialized General, Follow-Up, and Summary Agents",
        "Redis caching to reduce LLM latency and inference costs",
        "Automated extraction of key discussion points and concerns"
      ]
    },
    {
      id: "medquery",
      title: "MedQuery AI",
      tech: "LangChain, FastAPI, Next.js, FAISS, RAG",
      github: "https://github.com/Ronak-Malik/medquery-ai",
      live: null,
      shortDesc: "Multi-user RAG chatbot for medical reports with user-specific FAISS vector isolation.",
      overview: "An end-to-end multi-user RAG pipeline engineered to handle complex medical data while completely eliminating cross-user data leakage.",
      features: [
        "Per-user FAISS vector isolation via NextAuth",
        "Reduced LLM hallucinations by 40% over baseline models",
        "HuggingFace embeddings for sub-2-second query responses",
        "PDF ingestion with Recursive Character Text Splitting"
      ]
    },
    {
      id: "autoapply",
      title: "AutoApply-AI",
      tech: "Python, Playwright, Groq LLM API",
      github: "https://github.com/Ronak-Malik/autoApply",
      live: null,
      shortDesc: "Zero-Touch Job Application Pipeline built for high-velocity autonomy.",
      overview: "An intelligent, fully automated job application agent that scans listings, handles redirects, and leverages low-latency AI inference to dynamically parse forms.",
      features: [
        "Zero-Touch Execution bypassing captchas and multi-step models",
        "LLM-Driven DOM Parsing using Groq (Llama 3)",
        "Multi-Platform Integrations (LinkedIn, Wellfound, Naukri, etc.)",
        "Persistent Browser Contexts to eliminate repetitive MFA"
      ]
    },
    {
      id: "buzzchat",
      title: "BuzzChat",
      tech: "React, Node.js, Socket.IO, MongoDB, Cloudinary",
      github: "https://github.com/Ronak-Malik/FullStack-Chat-App",
      live: null,
      shortDesc: "Real-time MERN stack messaging platform with instant delivery and presence tracking.",
      overview: "A full-stack chat application enabling users to communicate instantly through one-on-one conversations, share images, and track online presence seamlessly.",
      features: [
        "Bi-directional real-time messaging using Socket.IO",
        "Secure JWT authentication and Bcrypt password hashing",
        "Cloudinary integration for optimized image sharing",
        "Global state management with Zustand and Tailwind UI"
      ]
    }
  ];

  // Theme Colors based on the provided image:
  // Background: #F5F2E6 (Warm Cream)
  // Text Primary: #1B2F2A (Deep Forest/Charcoal)
  // Accent: #E05D3A (Terracotta Orange)
  
  const secondaryBtnClass = "flex items-center justify-center gap-2.5 px-5 py-2.5 bg-transparent text-[#1B2F2A] border border-[#1B2F2A] text-sm font-bold uppercase tracking-wider rounded-none transition-all hover:bg-[#1B2F2A] hover:text-[#F5F2E6]";

  return (
    <div className="min-h-screen bg-[#F5F2E6] text-[#1B2F2A] font-sans selection:bg-[#E05D3A] selection:text-[#F5F2E6] scroll-smooth">
      
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#F5F2E6]/90 backdrop-blur-md border-b-2 border-[#1B2F2A] transition-all">
        <nav className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center overflow-x-auto no-scrollbar">
          <a href="#" className="font-serif font-black text-2xl text-[#1B2F2A] tracking-tighter shrink-0 uppercase">
            Ronak Malik
          </a>
          <div className="flex space-x-8 text-sm font-bold uppercase tracking-widest text-[#1B2F2A] whitespace-nowrap px-4">
            <a href="#projects" className="hover:text-[#E05D3A] transition-colors">Work</a>
            <a href="#tech" className="hover:text-[#E05D3A] transition-colors">Tech</a>
            
            <a href="#about" className="hover:text-[#E05D3A] transition-colors">About</a>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-20 space-y-40">
        
        {/* 1. Hero Section (Editorial Layout) */}
        <section id="hero" className="flex flex-col-reverse md:flex-row items-start justify-between gap-16 pt-10">
          <div className="space-y-10 flex-1 text-left relative z-10">
            
            {/* Highly Visible "Open to Roles" Editorial Badge */}
            <div className="inline-block border-2 border-[#1B2F2A] px-3 py-1.5 text-xs font-black tracking-[0.2em] uppercase text-[#1B2F2A]">
              Actively Open To Roles
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-serif font-black text-[#1B2F2A] leading-[0.9] tracking-tighter uppercase">
                Software <br />
                <span className="text-[#E05D3A] italic font-normal lowercase tracking-normal">Engineer</span>
              </h1>
              
              {/* Specific Roles Tags - Sharp Edges */}
              <div className="flex flex-wrap gap-2 pt-4">
                <span className="px-3 py-1 border border-[#1B2F2A] text-[#1B2F2A] text-xs font-bold uppercase tracking-widest">Generative AI</span>
                <span className="px-3 py-1 border border-[#1B2F2A] text-[#1B2F2A] text-xs font-bold uppercase tracking-widest">Agentic AI</span>
                <span className="px-3 py-1 border border-[#1B2F2A] text-[#1B2F2A] text-xs font-bold uppercase tracking-widest">MERN Stack</span>
                <span className="px-3 py-1 border border-[#1B2F2A] text-[#1B2F2A] text-xs font-bold uppercase tracking-widest">Next.js</span>
              </div>
            </div>

            {/* Editorial Line-Bordered Paragraph */}
            <div className="border-l-[3px] border-[#E05D3A] pl-5 py-1 text-lg text-[#1B2F2A]/80 leading-relaxed max-w-2xl font-medium">
              Building software that solves real problems—not just portfolio projects.
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setIsResumeModalOpen(true)} 
                className="flex items-center justify-center gap-2 px-6 py-2.5 bg-[#E05D3A] text-[#F5F2E6] font-bold uppercase tracking-wider text-sm border-2 border-[#E05D3A] hover:bg-transparent hover:text-[#E05D3A] transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                View Resume
              </button>
              <a href="https://github.com/Ronak-Malik" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/ronak-malik-047236285/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                LinkedIn
              </a>
              <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                LeetCode
              </a>
            </div>
          </div>
          
          {/* Photo with simple round shape, no hover */}
          <div className="flex-shrink-0 relative md:block hidden pt-4">
            <div className="w-64 h-64 overflow-hidden rounded-full border-4 border-[#1B2F2A]">
              <Image 
                src="/profile.jpeg" 
                alt="Ronak Malik" 
                width={256} 
                height={256} 
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. Featured Projects */}
        <section id="projects" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">Selected Work</h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-[#FCFAF2] border-2 border-[#1B2F2A] flex flex-col group hover:shadow-[6px_6px_0px_#1B2F2A] transition-all duration-300">
                <div className="p-8 flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-3xl font-serif font-black text-[#1B2F2A] tracking-tight">{project.title}</h3>
                  </div>
                  <p className="text-[#1B2F2A]/80 text-base leading-relaxed font-medium">{project.shortDesc}</p>
                  <p className="text-xs text-[#E05D3A] font-bold uppercase tracking-widest mt-4">
                    {project.tech}
                  </p>
                </div>
                
                <div className="px-8 pb-8 flex flex-col gap-3">
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center py-2.5 bg-transparent border-2 border-[#1B2F2A] text-[#1B2F2A] text-xs font-black uppercase tracking-widest hover:bg-[#1B2F2A] hover:text-[#F5F2E6] transition-colors">
                      GitHub
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center py-2.5 bg-[#1B2F2A] text-[#F5F2E6] text-xs font-black uppercase tracking-widest border-2 border-[#1B2F2A] hover:bg-[#E05D3A] hover:border-[#E05D3A] transition-colors">
                        Live Demo
                      </a>
                    )}
                  </div>
                  <button 
                    onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                    className="w-full py-3 text-xs font-bold uppercase tracking-widest transition-colors flex justify-center items-center gap-2 bg-[#F5F2E6] text-[#1B2F2A] border-t-2 border-[#1B2F2A] hover:text-[#E05D3A]"
                  >
                    {activeProject === project.id ? 'Close Details' : 'View Architecture'}
                    <svg className={`w-4 h-4 transition-transform duration-300 ${activeProject === project.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                </div>

                {/* Expanding Deep Dive Panel */}
                <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-[#F5F2E6] border-t-2 border-[#1B2F2A] ${activeProject === project.id ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0 border-t-0'}`}>
                  <div className="p-8 space-y-6">
                    <div>
                      <h4 className="text-[#E05D3A] font-black text-xs uppercase tracking-[0.2em] mb-2">
                        Overview
                      </h4>
                      <p className="text-base leading-relaxed text-[#1B2F2A] font-medium">{project.overview}</p>
                    </div>
                    <div>
                      <h4 className="text-[#E05D3A] font-black text-xs uppercase tracking-[0.2em] mb-2">
                        Engineering Highlights
                      </h4>
                      <ul className="space-y-3">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="text-base leading-relaxed text-[#1B2F2A] font-medium flex items-start gap-3">
                            <span className="text-[#E05D3A] font-black">✦</span> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Tech Stack */}
        <section id="tech" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">Technical Arsenal</h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="space-y-4">
              <h3 className="font-black text-[#E05D3A] text-xs uppercase tracking-widest border-b-2 border-[#1B2F2A]/10 pb-2">Languages</h3>
              <ul className="space-y-3 text-[#1B2F2A] text-sm font-bold">
                <li>Python</li>
                <li>JavaScript</li>
                <li>TypeScript</li>
                <li>Java</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-[#E05D3A] text-xs uppercase tracking-widest border-b-2 border-[#1B2F2A]/10 pb-2">GenAI & Agentic AI</h3>
              <ul className="space-y-3 text-[#1B2F2A] text-sm font-bold">
                <li>LangChain & LangGraph</li>
                <li>RAG & Multi-Agent system</li>
                <li>Hugging Face & FAISS</li>
                <li>Memory Management</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-[#E05D3A] text-xs uppercase tracking-widest border-b-2 border-[#1B2F2A]/10 pb-2">Frontend</h3>
              <ul className="space-y-3 text-[#1B2F2A] text-sm font-bold">
                <li>React.js & Next.js</li>
                <li>Tailwind CSS & ShadCN UI</li>
                <li>Zustand & Redux</li>
                <li>Zod Validation</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-[#E05D3A] text-xs uppercase tracking-widest border-b-2 border-[#1B2F2A]/10 pb-2">Backend</h3>
              <ul className="space-y-3 text-[#1B2F2A] text-sm font-bold">
                <li>Node.js & Express.js</li>
                <li>FastAPI & REST APIs</li>
                <li>MongoDB & PostgreSQL</li>
                <li>Redis & JWT Authentication</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-[#E05D3A] text-xs uppercase tracking-widest border-b-2 border-[#1B2F2A]/10 pb-2">Tools & Ops</h3>
              <ul className="space-y-3 text-[#1B2F2A] text-sm font-bold">
                <li>n8n Automation</li>
                <li>Playwright & Postman</li>
                <li>Git & GitHub Actions</li>
                <li>Docker & Vercel</li>
              </ul>
            </div>
          </div>
        </section>

        

       {/* 5. Problem Solving */}
        <section id="problem-solving" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">Problem Solving</h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>

          <div className="w-full">
            <div className="p-8 bg-[#FCFAF2] border-2 border-[#1B2F2A]">
              
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-3xl font-serif font-black text-[#1B2F2A]">LeetCode</h3>
                <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-widest text-[#E05D3A] flex items-center gap-1 hover:underline">
                  Profile <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              </div>
              
              <p className="text-base leading-relaxed font-medium text-[#1B2F2A]/80 max-w-4xl">
                Regularly solve algorithmic challenges to improve computational thinking, optimize solutions, and build a strong foundation in data structures and algorithms.
              </p>
              
            </div>
          </div>
        </section>

        

        {/* 6. About & Education */}
        <section id="about" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">about me </h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-lg text-[#1B2F2A] leading-relaxed font-medium">
             <p>
  Final-year Computer Science (AI & ML) student with hands-on experience building production-grade{" "}
  <span className="italic text-[#E05D3A] font-serif font-bold text-2xl">Full-Stack Web Applications</span>{" "}
  using the MERN stack and Next.js, intelligent{" "}
  <span className="italic text-[#E05D3A] font-serif font-bold text-2xl">Generative AI</span>{" "}
  systems with LangChain and RAG, and autonomous{" "}
  <span className="italic text-[#E05D3A] font-serif font-bold text-2xl">Agentic AI</span>{" "}
  solutions powered by LangGraph multi-agent architecture. 
</p>
              <p className=" font-serif font-bold text-2xl">
                Committed to engineering scalable, high-performance software that delivers measurable real-world impact.
              </p>
            </div>

            <div className="space-y-6">
              <div className="p-8 bg-[#FCFAF2] border-2 border-[#1B2F2A] relative">
                <div className="absolute top-0 left-0 w-2 h-full bg-[#E05D3A]"></div>
                <h3 className="text-xl font-serif font-black text-[#1B2F2A]">Dr. A.P.J. Abdul Kalam Technical University</h3>
                <p className="text-[#E05D3A] text-sm font-bold uppercase tracking-widest mt-2">B.Tech Computer Science (AI & ML)</p>
                <div className="flex justify-between items-center mt-8 text-xs text-[#1B2F2A] font-black uppercase tracking-[0.2em] pt-4 border-t-2 border-[#1B2F2A]/10">
                  <span>India</span>
                  <span>2023 — 2027</span>
                  <span>CGPA: 7.1/10</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="py-24 border-y-2 border-[#1B2F2A] flex flex-col items-center text-center space-y-8 bg-[#1B2F2A] text-[#F5F2E6]">
          <h2 className="text-5xl font-serif font-black tracking-tighter uppercase">Let's Connect.</h2>
          <p className="text-lg max-w-xl font-medium text-[#F5F2E6]/80">
            Whether you have a question, a project idea, or are <span className="text-[#E05D3A] font-bold">currently hiring</span>, I am always open to discussing new opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
            <a href="mailto:reeshumalik7@gmail.com" className="px-8 py-4 bg-[#E05D3A] text-[#F5F2E6] text-sm font-black tracking-widest border-2 border-[#E05D3A] transition-colors hover:bg-transparent hover:text-[#E05D3A]">
              reeshumalik7@gmail.com
            </a>
            <a href="tel:+919548354477" className="px-8 py-4 bg-transparent text-[#F5F2E6] border-2 border-[#F5F2E6] text-sm font-black uppercase tracking-widest transition-colors hover:bg-[#F5F2E6] hover:text-[#1B2F2A]">
              +91 95483 54477
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#FCFAF2] border-t-2 border-[#1B2F2A] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xl font-serif font-black tracking-tighter uppercase text-[#1B2F2A]">
            Ronak Malik.
          </p>
          <div className="flex gap-8">
             <a href="https://github.com/Ronak-Malik" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E05D3A] transition-colors">GitHub</a>
             <a href="https://www.linkedin.com/in/ronak-malik-047236285/" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E05D3A] transition-colors">LinkedIn</a>
             <a href="https://leetcode.com/u/Ronak_malik/" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E05D3A] transition-colors">LeetCode</a>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A]/50">© {new Date().getFullYear()} All rights reserved.</p>
       </div>
      </footer>

      {/* Resume Viewer Modal */}
      {isResumeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B2F2A]/90 p-4 sm:p-8 backdrop-blur-sm">
          <div className="bg-[#F5F2E6] w-full max-w-5xl h-full max-h-[90vh] flex flex-col border-2 border-[#1B2F2A] shadow-[8px_8px_0px_#E05D3A]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b-2 border-[#1B2F2A] bg-[#FCFAF2]">
              <h3 className="font-serif font-black text-xl uppercase tracking-widest text-[#1B2F2A]">Resume</h3>
              <div className="flex gap-4">
                <a 
                  href="/ronak_malik-resume.pdf" 
                  download 
                  className="px-4 py-2 bg-[#E05D3A] text-[#F5F2E6] text-xs font-black uppercase tracking-widest border-2 border-[#E05D3A] transition-colors hover:bg-transparent hover:text-[#E05D3A]"
                >
                  Download
                </a>
                <button 
                  onClick={() => setIsResumeModalOpen(false)} 
                  className="px-4 py-2 bg-transparent text-[#1B2F2A] text-xs font-black uppercase tracking-widest border-2 border-[#1B2F2A] transition-colors hover:bg-[#1B2F2A] hover:text-[#F5F2E6]"
                >
                  Close
                </button>
              </div>
            </div>
            
            {/* Modal Body / PDF Viewer */}
            <div className="flex-grow w-full h-full p-2 bg-[#1B2F2A]/5">
               <iframe 
                 src="/ronak_malik-resume.pdf" 
                 className="w-full h-full border-2 border-[#1B2F2A]/20" 
                 title="Resume PDF"
               ></iframe>
            </div>

          </div>
        </div>
      )}
      
    </div>
  );
}