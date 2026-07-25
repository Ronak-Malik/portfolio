"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [collegeImgError, setCollegeImgError] = useState(false); // New state to safely handle missing college image

  // Typewriter Effect Logic
  const [typewriterText, setTypewriterText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const words = ["Engineer", "Developer", "Architect"];
    let timer: NodeJS.Timeout;
    
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setTypewriterText(
        isDeleting
          ? fullText.substring(0, typewriterText.length - 1)
          : fullText.substring(0, typewriterText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && typewriterText === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typewriterText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typewriterText, isDeleting, loopNum, typingSpeed]);

  const projects = [
    {
      id: "enkrypt",
      title: "enKrypt",
      image: "/enkrypt.png",
      tech: "Next.js, TypeScript, MongoDB, NextAuth, Redis",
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
      image: "/leeto.png",
      tech: "LangGraph, FastAPI, Next.js, PostgreSQL, n8n",
      github: "https://github.com/Ronak-Malik/CodePilot-AI",
      live: "https://leetotracker.vercel.app/",
      shortDesc: "Automates the coding feedback loop with AI-generated insights and tracking via email with a personalised context Multiagent chatbot.",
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
      image: "/sales.png",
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
      image: "/medquery.png",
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
      image: "/autoapply.png",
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
      image: "/buzzchat.png",
      tech: "React, Node.js, Socket.IO, MongoDB",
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

  // SVG Icons for Skills
  const icons: Record<string, React.JSX.Element> = {
    // Languages
    "Python": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3776AB]" fill="currentColor"><path d="M14.25.18c.9.15 1.92.34 2.55.5 2.14.54 3.03 1.5 3.32 3.12.14.77.16 2.37.04 3.1-.1.54-.25.86-.54 1.15-.3.3-.65.45-1.12.45h-3.4v-2.35c0-1.84-1.3-3.15-3.14-3.15H7.72V1.6C7.72.6 8.52.12 9.57.06c1.17-.06 3.73-.04 4.68.12zm-3.8 2.05c-.46 0-.82.35-.82.8s.36.8.82.8c.45 0 .8-.35.8-.8s-.35-.8-.8-.8zM4.1 6.54c-.6.1-1.2.25-1.74.5-1.8.82-2.3 2.12-2.3 4.2 0 1.9.36 2.8 1.48 3.52.4.25 1.05.42 1.83.5H6.8v2.36c0 1.83 1.3 3.14 3.13 3.14h4.25v1.4c0 1-.8 1.47-1.85 1.53-1.17.06-3.73.04-4.68-.13-.9-.15-1.92-.34-2.55-.5-2.14-.54-3.03-1.5-3.32-3.12-.14-.77-.16-2.37-.04-3.1.1-.54.25-.86.54-1.15.3-.3.65-.45 1.12-.45h3.4v2.35c0 1.84 1.3 3.15 3.14 3.15h4.25V17.5H9.95c-1.83 0-3.14-1.3-3.14-3.14V8.56c0-1.07.64-1.78 1.85-1.93l-4.56-.09zM13.55 19.8c.45 0 .8.35.8.8s-.35.8-.8.8c-.46 0-.82-.35-.82-.8s.36-.8.82-.8z"/></svg>,
    "JavaScript": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F7DF1E]" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.494.555-.66 1.14-.66.81 0 1.245.345 1.485 1.02l2.355-.84c-.496-1.545-1.845-2.22-3.84-2.22-2.16 0-3.66 1.05-3.66 2.925 0 1.515 1.05 2.37 3.39 3.09 1.185.39 1.545.72 1.605 1.29.045.435-.12.87-1.08.87-1.17 0-1.875-.525-2.1-1.395l-2.43.915c.495 1.935 2.385 2.76 4.605 2.76 2.355 0 3.825-1.095 3.825-3.09 0-.015 0-.03-.015-.045zM9.464 12.016v-6.9H6.434v8.835c0 1.935 1.155 3.015 3.42 3.015 1.635 0 2.505-.525 2.97-1.425l-2.055-1.38c-.285.525-.705.795-1.14.795-.69 0-.96-.405-.96-1.56v-4.14h.015z"/></svg>,
    "TypeScript": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#3178C6]" fill="currentColor"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 23.875 0H1.125zM12 18.062V15.22h-3.938v-5.626h4.313v5.625h2.437v2.843H12zm5.813-10.312c1.781 0 3.187.984 3.562 2.625h-2.437c-.188-.656-.656-.984-1.219-.984-.75 0-1.219.469-1.219 1.031 0 .656.469.844 1.5 1.125 1.594.375 2.625 1.125 2.625 2.625 0 1.688-1.406 2.813-3.188 2.813-2.062 0-3.562-1.031-3.937-2.813h2.437c.281.844.844 1.219 1.5 1.219.844 0 1.312-.469 1.312-1.125 0-.75-.469-.938-1.594-1.219-1.594-.469-2.531-1.125-2.531-2.531 0-1.5 1.313-2.766 3.188-2.766z"/></svg>,
    "Java": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#5382A1]" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3M10 1v3M14 1v3"/></svg>,

    // GenAI & Agentic AI
    "LangChain": <svg className="w-5 h-5 text-[#3178C6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>,
    "LangGraph": <svg className="w-5 h-5 text-[#E26546]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"></path></svg>,
    "RAG": <svg className="w-5 h-5 text-[#E05D3A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>,
    "Multi-Agent System": <svg className="w-5 h-5 text-[#D63AFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>,
    "Hugging Face": <svg className="w-5 h-5 text-[#FFD21E]" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none"/><circle cx="9" cy="9" r="1.5" fill="#000"/><circle cx="15" cy="9" r="1.5" fill="#000"/></svg>,
    "FAISS": <svg className="w-5 h-5 text-[#4E89C6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"></path></svg>,
    "Memory Management": <svg className="w-5 h-5 text-[#8B5CF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg>,

    // Frontend
    "React.js": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#61DAFB]" fill="currentColor"><path d="M11.854 22.251c-4.482 0-8.236-2.187-9.52-5.187.643-1.63 2.215-3.033 4.298-3.999 1.488-.691 3.235-1.111 5.093-1.218v-.002c1.944.092 3.766.52 5.312 1.233 2.05.944 3.6 2.316 4.26 3.916-1.246 3.056-5.068 5.257-9.443 5.257zm-5.69-2.09c1.558 1.011 3.528 1.59 5.69 1.59 1.948 0 3.73-.497 5.202-1.365a7.994 7.994 0 0 1-5.202 1.866 7.994 7.994 0 0 1-5.69-2.091zm10.748-4.996c-1.362-.647-3.003-1.054-4.793-1.166v-.002c-1.895.101-3.627.525-5.061 1.196-1.748.816-3.053 2.001-3.606 3.324a7.994 7.994 0 0 0 3.606 1.859c1.558 1.011 3.528 1.59 5.69 1.59 1.948 0 3.73-.497 5.202-1.365a7.994 7.994 0 0 0-1.038-6.636zM11.854 1.749c4.482 0 8.236 2.187 9.52 5.187-.643 1.63-2.215 3.033-4.298 3.999-1.488.691-3.235 1.111-5.093 1.218v.002c-1.944-.092-3.766-.52-5.312-1.233-2.05-.944-3.6-2.316-4.26-3.916 1.246-3.056 5.068-5.257 9.443-5.257zm5.69 2.09c-1.558-1.011-3.528-1.59-5.69-1.59-1.948 0-3.73.497-5.202 1.365a7.994 7.994 0 0 1 5.202-1.866 7.994 7.994 0 0 1 5.69 2.091zm-10.748 4.996c1.362.647 3.003 1.054 4.793 1.166v.002c1.895-.101 3.627-.525 5.061-1.196 1.748-.816 3.053-2.001 3.606-3.324a7.994 7.994 0 0 0-3.606-1.859c-1.558-1.011-3.528-1.59-5.69-1.59-1.948 0-3.73.497-5.202 1.365a7.994 7.994 0 0 0 1.038 6.636zM5.525 6.03c.532-1.22 1.7-2.327 3.23-3.09 1.488-.737 3.235-1.157 5.099-1.233.15-.005.3-.008.451-.008 4.453 0 8.243 2.187 9.53 5.187.633 1.455.512 3.076-.328 4.61-1.328 2.42-4.04 4.14-7.53 4.908a8.03 8.03 0 0 1-1.077 4.147c-1.246 3.056-5.068 5.257-9.443 5.257-.655 0-1.294-.06-1.91-.173A7.99 7.99 0 0 1 5.525 6.03zm12.95 5.97c1.328-2.42 1.449-4.041.816-5.496-1.246-3.056-5.068-5.257-9.443-5.257a7.99 7.99 0 0 0-3.921 1.017c-1.53.763-2.698 1.87-3.23 3.09-.633 1.455-.512 3.076.328 4.61 1.328 2.42 4.04 4.14 7.53 4.908a8.03 8.03 0 0 0 1.077-4.147c1.246-3.056 5.068-5.257 9.443-5.257a7.99 7.99 0 0 0 3.921-1.017c1.53-.763 2.698-1.87 3.23-3.09-.633-1.455-.512-3.076.328-4.61-1.328-2.42-4.04-4.14-7.53-4.908z"/></svg>,
    "Next.js": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#000000]" fill="currentColor"><path d="M11.983 23.955c6.623 0 11.983-5.36 11.983-11.977C23.966 5.358 18.606 0 11.983 0 5.36 0 0 5.358 0 11.978c0 6.617 5.36 11.977 11.983 11.977zm-.59-16.744h1.705l6.452 9.946-1.42 1.054-5.032-7.753v7.753h-1.705V7.21zm-2.073 7.753H7.615v-1.761h1.705v1.761zm0-3.064H7.615V10.14h1.705v1.759zm0-3.065H7.615V7.21h1.705v1.625z"/></svg>,
    "Tailwind CSS": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#38B2AC]" fill="currentColor"><path d="M12.001,4.8c-3.208,0-5.455,1.561-6.741,4.683c1.286-2.081,2.889-2.731,4.814-1.949 c1.114,0.453,1.909,1.267,2.784,2.164c1.332,1.365,2.81,2.881,6.386,2.881c3.208,0,5.455-1.561,6.741-4.683 c-1.286,2.081-2.889,2.731-4.814,1.949c-1.114-0.453-1.909-1.267-2.784-2.164C17.054,6.316,15.576,4.8,12.001,4.8z M5.259,11.378 c-3.208,0-5.455,1.561-6.741,4.683c1.286-2.081,2.889-2.731,4.814-1.949c1.114,0.453,1.909,1.267,2.784,2.164 c1.332,1.365,2.81,2.881,6.386,2.881c3.208,0,5.455-1.561,6.741-4.683c-1.286,2.081-2.889,2.731-4.814,1.949 c-1.114-0.453-1.909-1.267-2.784-2.164C10.312,12.894,8.834,11.378,5.259,11.378z"/></svg>,
    "ShadCN UI": <svg className="w-5 h-5 text-[#000000]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>,
    "Zustand": <svg className="w-5 h-5 text-[#A55F55]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10a4 4 0 108 0 4 4 0 00-8 0zm12 4a4 4 0 100-8 4 4 0 000 8zm-8 4a4 4 0 100-8 4 4 0 000 8z"></path></svg>,
    "Redux": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#764ABC]" fill="currentColor"><path d="M18.847 13.923c.361-1.391.801-3.081 1.054-4.444.606-3.238.169-4.846-1.597-5.59-1.599-.67-3.69-.172-6.529 1.34a26.69 26.69 0 0 0-4.004 2.593c-.636-.502-1.258-1.026-1.848-1.564 1.309-1.464 2.951-2.923 4.965-4.103 2.656-1.554 4.887-2.146 6.55-1.455 1.831.758 2.502 2.68 1.956 5.626-.299 1.62-.835 3.65-1.282 5.305a41.87 41.87 0 0 1-.725 2.292zM8.995 14.821c.582.529 1.189 1.036 1.802 1.517-.504 1.35-.916 2.825-1.216 4.195-.563 2.544-1.206 4.316-2.616 4.908-1.536.643-3.666-.231-6.195-2.457-2.227-1.955-3.321-4.053-3.313-5.696.008-1.503 1.01-2.463 2.924-2.82 1.557-.288 3.513-.357 5.257-.291 1.253.048 2.416.143 3.357.644zm11.96-1.03c-1.854.298-3.791.31-5.467.243-.701-.027-1.365-.084-1.99-.166.425-1.218.775-2.527 1.05-3.774 2.115-.494 4.545-.733 6.945-.635 2.655.109 4.67.928 5.619 2.14.883 1.132.893 2.852-.395 5.093-1.401 2.433-3.653 4.417-6.262 5.512-1.272.532-2.392.833-3.415.939l1.915-1.637zm-9.08 3.195a28.056 28.056 0 0 1-1.85-1.564c-.604.536-1.196 1.047-1.765 1.534.254 1.353.649 3.01 1.047 4.567.876 3.407 1.639 5.378 3.498 5.864 1.951.512 4.128-.616 6.321-3.149a17.842 17.842 0 0 0 2.96-3.957c-1.205-.121-2.436-.453-3.805-1.036-1.488-.636-2.73-1.493-3.69-2.397a26.241 26.241 0 0 1-2.716 2.138zM6.541 7.426C4.013 9.426 2.052 11.238 1.493 12.833c-.482 1.385-.347 2.812.569 3.738 1.002 1.007 2.84 1.258 5.433.684.582-.128 1.189-.313 1.824-.54-1.111-1.325-2.039-2.825-2.775-4.444z"/></svg>,
    "Zod Validation": <svg className="w-5 h-5 text-[#3068B7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,

    // Backend
    "Node.js": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#339933]" fill="currentColor"><path d="M11.87 0a1.134 1.134 0 0 0-.585.16L1.13 6.02A1.187 1.187 0 0 0 .546 7.03v10a1.168 1.187 0 0 0 .584 1.01l10.155 5.86a1.134 1.134 0 0 0 1.17 0l10.155-5.86a1.168 1.187 0 0 0 .584-1.01v-10a1.168 1.187 0 0 0-.584-1.01L12.455.16A1.134 1.134 0 0 0 11.87 0zm.116 3.65c.343 0 .61.272.61.615 0 .343-.267.615-.61.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zm-2.457.77a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zm4.896 0c.343 0 .615.272.615.615 0 .343-.272.615-.615.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM7.054 5.96a.616.616 0 0 1 .615.615c0 .343-.272.615-.615.615A.616.616 0 0 1 6.44 6.575c0-.343.272-.615.614-.615zm9.658 0a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM4.58 7.502a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM19.186 7.5a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.614-.615c0-.343.271-.615.614-.615zM2.87 9.878a.616.616 0 0 1 .615.615c0 .343-.272.615-.615.615a.616.616 0 0 1-.614-.615c0-.343.271-.615.614-.615zm17.962 0c.343 0 .614.272.614.615 0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615z"/></svg>,
    "Express.js": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#000000]" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 21.6c-5.302 0-9.6-4.298-9.6-9.6S6.698 2.4 12 2.4s9.6 4.298 9.6 9.6-4.298 9.6-9.6 9.6zM8.4 14.4h-2.4v-4.8h2.4c1.325 0 2.4 1.075 2.4 2.4s-1.075 2.4-2.4 2.4zm0-3.6h-1.2v2.4h1.2c.663 0 1.2-.537 1.2-1.2s-.537-1.2-1.2-1.2zm6.6 3.6h-1.2l-1.2-2.4h-.6v2.4h-1.2v-4.8h1.8c1.325 0 2.4 1.075 2.4 2.4 0 .93-.526 1.733-1.31 2.15l1.31 2.65zm-1.8-3.6h-.6v1.2h.6c.331 0 .6-.269.6-.6s-.269-.6-.6-.6z"/></svg>,
    "FastAPI": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#009688]" fill="currentColor"><path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13.5h-13L12 6.5z"/></svg>,
    "REST APIs": <svg className="w-5 h-5 text-[#4E89C6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4h16v4H4zm0 6h16v4H4zm0 6h16v4H4z"></path></svg>,
    "MongoDB": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#47A248]" fill="currentColor"><path d="M12 0C7.2 0 5 4.3 5 8c0 4 3 6.5 4.5 10-.5 1-1.5 2-1.5 2h2c1.5 0 3-1 3-3 0 2 1.5 3 3 3h2s-1-1-1.5-2c1.5-3.5 4.5-6 4.5-10 0-3.7-2.2-8-7-8z"/></svg>,
    "PostgreSQL": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#336791]" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-13h-2v2h2V7zm0 4h-2v6h2v-6z"/></svg>,
    "Redis": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#DC382D]" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-4-9h8v2H8v-2z"/></svg>,
    "JWT Authentication": <svg className="w-5 h-5 text-[#D63AFF]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0L1.5 5.5l.385 11.23L12 24l10.115-7.27L22.5 5.5 12 0zm0 2.6l8.5 4.5-.3 9.4-8.2 5.9-8.2-5.9-.3-9.4L12 2.6z"/></svg>,

    // Tools & Ops
    "n8n Automation": <svg className="w-5 h-5 text-[#FF6D5A]" fill="currentColor" viewBox="0 0 24 24"><path d="M6 12a6 6 0 1112 0 6 6 0 01-12 0zm6-4a4 4 0 100 8 4 4 0 000-8z"/></svg>,
    "Playwright": <svg className="w-5 h-5 text-[#2EAD33]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
    "Postman": <svg className="w-5 h-5 text-[#FF6C37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 18a6 6 0 110-12 6 6 0 010 12z"/></svg>,
    "Git": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F05032]" fill="currentColor"><path d="M23.546 10.93L13.067.452a1.458 1.458 0 0 0-2.062 0L8.528 2.929l3.053 3.053a2.155 2.155 0 0 1 1.764 1.107 2.164 2.164 0 0 1-1.077 2.912l.628 3.542a2.16 2.16 0 0 1 2.378 1.472 2.16 2.16 0 0 1-2.909 2.584 2.156 2.156 0 0 1-1.393-2.31l-.647-3.66a2.16 2.16 0 0 1-2.278-1.579L5.05 7.153 1.452 10.93a1.458 1.458 0 0 0 0 2.062l10.478 10.478a1.458 1.458 0 0 0 2.062 0l9.554-9.554a1.458 1.458 0 0 0 0-2.062z"/></svg>,
    "GitHub Actions": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#2088FF]" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6S6.7 2.4 12 2.4s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6zm-1-14.4h2v5h-2zM10.8 15h2.4v2h-2.4z"/></svg>,
    "Docker": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#2496ED]" fill="currentColor"><path d="M11.968 0C5.36 0 0 5.36 0 11.968s5.36 11.968 11.968 11.968 11.968-5.36 11.968-11.968S18.576 0 11.968 0zm-3.3 16.5c-1.32 0-2.4-.44-3.19-1.32-.79-.88-1.18-1.98-1.18-3.3s.39-2.42 1.18-3.3c.79-.88 1.87-1.32 3.19-1.32 1.32 0 2.4.44 3.19 1.32.79.88 1.18 1.98 1.18 3.3s-.39 2.42-1.18 3.3c-.79.88-1.87 1.32-3.19 1.32zm8.58-1.32c-.79.88-1.87 1.32-3.19 1.32s-2.4-.44-3.19-1.32c-.79-.88-1.18-1.98-1.18-3.3s.39-2.42 1.18-3.3c.79-.88 1.87-1.32 3.19-1.32 1.32 0 2.4.44 3.19 1.32.79.88 1.18 1.98 1.18 3.3s-.39 2.42-1.18 3.3z"/></svg>,
    "Vercel": <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#000000]" fill="currentColor"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>
  };

  const secondaryBtnClass = "flex items-center justify-center gap-2.5 px-6 py-3 bg-transparent text-[#1B2F2A] border-2 border-[#1B2F2A] text-sm font-black uppercase tracking-widest rounded-2xl transition-all hover:bg-[#1B2F2A] hover:text-[#FDEAA8] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(27,47,42,0.1)]";

  return (
    <div className="min-h-screen bg-[#FDEAA8] text-[#1B2F2A] font-sans selection:bg-[#E26546] selection:text-[#FFFDF6] scroll-smooth">
      
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#FDEAA8]/90 backdrop-blur-md border-b-2 border-[#1B2F2A]/10 transition-all">
        <nav className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center overflow-x-auto no-scrollbar">
          <a href="#" className="font-serif font-black text-2xl text-[#1B2F2A] tracking-tighter shrink-0">
            Ronak Malik
          </a>
          <div className="flex space-x-8 text-sm font-bold uppercase tracking-widest text-[#1B2F2A]/80 whitespace-nowrap px-4">
            <a href="#projects" className="hover:text-[#E26546] transition-colors">Work</a>
            <a href="#tech" className="hover:text-[#E26546] transition-colors">Tech</a>
            <a href="#problem-solving" className="hover:text-[#E26546] transition-colors">Stats</a>
            <a href="#about" className="hover:text-[#E26546] transition-colors">About</a>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-20 space-y-40">
        
        {/* 1. Hero Section */}
        <section id="hero" className="flex flex-col-reverse md:flex-row items-start justify-between gap-16 pt-10">
          <div className="space-y-10 flex-1 text-left relative z-10">
            
            <div className="inline-block bg-[#E26546]/10 border-2 border-[#E26546]/20 px-4 py-2 text-xs font-black tracking-[0.2em] uppercase text-[#E26546] rounded-full">
              Actively Open To Roles
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-serif font-black text-[#1B2F2A] leading-[0.9] tracking-tighter">
                Software <br />
                <span className="text-[#E26546] font-serif font-black inline-block min-w-[300px]">
                  {typewriterText}
                  <span className="animate-pulse border-r-4 border-[#E26546] ml-1"></span>
                </span>
              </h1>
              
              <div className="flex flex-wrap gap-2 pt-4">
                {["Generative AI", "Agentic AI", "MERN Stack", "Next.js"].map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-[#FFFDF6] border-2 border-[#1B2F2A]/10 text-[#1B2F2A] text-xs font-bold uppercase tracking-widest rounded-xl shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-l-[4px] border-[#E26546] pl-6 py-2 text-lg text-[#1B2F2A]/80 leading-relaxed max-w-2xl font-medium">
              <p>
                Final-year Computer Science (AI & ML) student with hands-on experience building production-grade{" "}
                <span className="text-[#E26546] font-serif font-bold text-2xl">Full-Stack Web Applications</span>{" "}
                using the MERN stack and Next.js, intelligent{" "}
                <span className="text-[#E26546] font-serif font-bold text-2xl">Generative AI</span>{" "}
                systems with LangChain and RAG, and autonomous{" "}
                <span className="text-[#E26546] font-serif font-bold text-2xl">Agentic AI</span>{" "}
                solutions powered by LangGraph multi-agent architecture. 
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-6">
              <button 
                onClick={() => setIsResumeModalOpen(true)} 
                className="flex items-center justify-center gap-2 px-8 py-3 bg-[#E26546] text-[#FFFDF6] font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-[#1B2F2A] hover:-translate-y-1 transition-all shadow-[4px_4px_0px_rgba(27,47,42,0.1)]"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                View Resume
              </button>
              
              <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                LeetCode
              </a>
              <a href="https://github.com/Ronak-Malik" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/ronak-malik-047236285/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                LinkedIn
              </a>
            </div>
          </div>
          
          <div className="flex-shrink-0 relative md:block hidden pt-4">
            <div className="w-72 h-72 overflow-hidden rounded-full border-4 border-[#FFFDF6] shadow-[0_10px_40px_rgba(226,101,70,0.2)]">
              <Image 
                src="/profile.jpeg" 
                alt="Ronak Malik" 
                width={288} 
                height={288} 
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. Featured Projects */}
        <section id="projects" className="space-y-12">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#1B2F2A] tracking-tighter">Selected Work</h2>
            <p className="text-[#1B2F2A]/60 font-medium mt-4 max-w-2xl">Production-grade applications and AI systems engineered for real-world impact.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={project.id} className="bg-[#FFFDF6] rounded-3xl overflow-hidden border border-[#1B2F2A]/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col group hover:-translate-y-2 transition-all duration-300">
                
                {/* Image Header with Overlay Links */}
                <div className="relative w-full h-48 bg-[#1B2F2A]/5 overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 3}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 flex gap-2 z-10">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="w-10 h-10 bg-[#FFFDF6]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#1B2F2A] hover:bg-[#E26546] hover:text-[#FFFDF6] transition-colors shadow-sm" title="Live Site">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="w-10 h-10 bg-[#FFFDF6]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#1B2F2A] hover:bg-[#1B2F2A] hover:text-[#FFFDF6] transition-colors shadow-sm" title="GitHub">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-8 flex-grow space-y-4">
                  <h3 className="text-2xl font-serif font-black text-[#1B2F2A] leading-tight">{project.title}</h3>
                  <p className="text-[#1B2F2A]/70 text-sm leading-relaxed font-medium">{project.shortDesc}</p>
                </div>
                
                <div className="px-8 pb-8 mt-auto">
                  <button 
                    onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                    className="w-full py-3 text-xs font-black uppercase tracking-widest transition-all rounded-xl flex justify-center items-center gap-2 bg-[#FDEAA8]/50 text-[#1B2F2A] hover:bg-[#E26546] hover:text-[#FFFDF6]"
                  >
                    {activeProject === project.id ? 'Close Details' : 'Deep Dive'}
                    <svg className={`w-4 h-4 transition-transform duration-300 ${activeProject === project.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                </div>

                {/* Expanding Deep Dive Panel */}
                <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-[#FDEAA8]/20 ${activeProject === project.id ? 'max-h-[800px] opacity-100 border-t border-[#1B2F2A]/5' : 'max-h-0 opacity-0 border-t-0'}`}>
                  <div className="p-8 space-y-6">
                    <div>
                      <h4 className="text-[#E26546] font-black text-xs uppercase tracking-[0.2em] mb-2">Overview</h4>
                      <p className="text-sm leading-relaxed text-[#1B2F2A]/80 font-medium">{project.overview}</p>
                    </div>
                    <div>
                      <h4 className="text-[#E26546] font-black text-xs uppercase tracking-[0.2em] mb-2">Engineering Highlights</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="text-sm leading-relaxed text-[#1B2F2A]/80 font-medium flex items-start gap-2">
                            <span className="text-[#E26546] font-black mt-0.5">▹</span> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {project.tech.split(', ').map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-[#FFFDF6] border border-[#1B2F2A]/10 text-[#1B2F2A] text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Tech Stack (Fully Separated Skills with Specific Logos) */}
        <section id="tech" className="space-y-12">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#1B2F2A] tracking-tighter">Technical Skills</h2>
            <p className="text-[#1B2F2A]/60 font-medium mt-4 max-w-2xl">The tools and frameworks I use to bring ideas to life.</p>
          </div>
          
          <div className="space-y-10">
            
            {/* Languages */}
            <div>
              <h3 className="font-bold text-[#1B2F2A] text-xl mb-6 font-serif">Languages</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Python", icon: icons["Python"] },
                  { name: "JavaScript", icon: icons["JavaScript"] },
                  { name: "TypeScript", icon: icons["TypeScript"] },
                  { name: "Java", icon: icons["Java"] }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 px-6 py-4 bg-[#FFFDF6] rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-[#1B2F2A]/5 hover:-translate-y-1 transition-transform cursor-default">
                    {skill.icon}
                    <span className="font-semibold text-[#1B2F2A]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* GenAI & Agentic AI */}
            <div>
              <h3 className="font-bold text-[#1B2F2A] text-xl mb-6 font-serif">GenerativeAI & Agentic AI</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "LangChain", icon: icons["LangChain"] },
                  { name: "LangGraph", icon: icons["LangGraph"] },
                  { name: "RAG", icon: icons["RAG"] },
                  { name: "Multi-Agent System", icon: icons["Multi-Agent System"] },
                  { name: "Hugging Face", icon: icons["Hugging Face"] },
                  { name: "FAISS", icon: icons["FAISS"] },
                  { name: "Memory Management", icon: icons["Memory Management"] }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 px-6 py-4 bg-[#FFFDF6] rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-[#1B2F2A]/5 hover:-translate-y-1 transition-transform cursor-default">
                    {skill.icon}
                    <span className="font-semibold text-[#1B2F2A]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div>
              <h3 className="font-bold text-[#1B2F2A] text-xl mb-6 font-serif">Frontend Development</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "React.js", icon: icons["React.js"] },
                  { name: "Next.js", icon: icons["Next.js"] },
                  { name: "Tailwind CSS", icon: icons["Tailwind CSS"] },
                  { name: "ShadCN UI", icon: icons["ShadCN UI"] },
                  { name: "Zustand", icon: icons["Zustand"] },
                  { name: "Redux", icon: icons["Redux"] },
                  { name: "Zod Validation", icon: icons["Zod Validation"] }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 px-6 py-4 bg-[#FFFDF6] rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-[#1B2F2A]/5 hover:-translate-y-1 transition-transform cursor-default">
                    {skill.icon}
                    <span className="font-semibold text-[#1B2F2A]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div>
              <h3 className="font-bold text-[#1B2F2A] text-xl mb-6 font-serif">Backend Development</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Node.js", icon: icons["Node.js"] },
                  { name: "Express.js", icon: icons["Express.js"] },
                  { name: "FastAPI", icon: icons["FastAPI"] },
                  { name: "REST APIs", icon: icons["REST APIs"] },
                  { name: "MongoDB", icon: icons["MongoDB"] },
                  { name: "PostgreSQL", icon: icons["PostgreSQL"] },
                  { name: "Redis", icon: icons["Redis"] },
                  { name: "JWT Authentication", icon: icons["JWT Authentication"] }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 px-6 py-4 bg-[#FFFDF6] rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-[#1B2F2A]/5 hover:-translate-y-1 transition-transform cursor-default">
                    {skill.icon}
                    <span className="font-semibold text-[#1B2F2A]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Ops */}
            <div>
              <h3 className="font-bold text-[#1B2F2A] text-xl mb-6 font-serif">Tools technologies</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "n8n Automation", icon: icons["n8n Automation"] },
                  { name: "Playwright", icon: icons["Playwright"] },
                  { name: "Postman", icon: icons["Postman"] },
                  { name: "Git", icon: icons["Git"] },
                  { name: "GitHub Actions", icon: icons["GitHub Actions"] },
                  { name: "Docker", icon: icons["Docker"] },
                  { name: "Vercel", icon: icons["Vercel"] }
                ].map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 px-6 py-4 bg-[#FFFDF6] rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-[#1B2F2A]/5 hover:-translate-y-1 transition-transform cursor-default">
                    {skill.icon}
                    <span className="font-semibold text-[#1B2F2A]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 4. Problem Solving (White LeetCode Card) */}
        <section id="problem-solving" className="space-y-12">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#1B2F2A] tracking-tighter">Problem Solving Profile</h2>
            <p className="text-[#1B2F2A]/60 font-medium mt-4 max-w-2xl">Building a strong foundation in data structures and algorithmic optimization.</p>
          </div>

          <div className="w-full max-w-4xl mx-auto">
            <div className="p-8 md:p-10 bg-[#FFFDF6] rounded-[2rem] border border-[#1B2F2A]/10 shadow-[0_8px_30px_rgb(0,0,0,0.05)] relative overflow-hidden">
              
              {/* Card Header */}
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-[#FFFDF6] rounded-2xl flex items-center justify-center shadow-sm border border-[#1B2F2A]/5">
                    {/* Custom LeetCode Logo SVG */}
                    <svg className="w-8 h-8 text-[#E26546]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114l5.313-5.693a.522.522 0 0 1 .744-.012l.012.012l6.32 6.196a1.38 1.38 0 0 0 1.954-.002 1.377 1.377 0 0 0 0-1.95l-6.321-6.196A1.372 1.372 0 0 0 13.483 0zm4.512 11.23a1.377 1.377 0 0 0-1.374 1.378 1.376 1.376 0 0 0 1.374 1.374h5.275a1.376 1.376 0 0 0 1.374-1.374 1.377 1.377 0 0 0-1.374-1.378h-5.275z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-[#1B2F2A]">LeetCode</h3>
                    <p className="text-[#1B2F2A]/60 font-medium tracking-wide mt-1 text-lg">@Ronak_malik</p>
                  </div>
                </div>
                
                <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full border border-[#1B2F2A]/10 bg-[#FDEAA8]/30 flex items-center justify-center hover:bg-[#FDEAA8] transition-colors">
                  <svg className="w-6 h-6 text-[#1B2F2A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              </div>

              {/* Inner Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
                
                {/* Solved */}
                <div className="bg-[#FDEAA8]/40 p-6 rounded-2xl border border-[#1B2F2A]/5">
                  <div className="flex items-center gap-2 mb-3 text-[#1B2F2A]/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"></circle><circle cx="12" cy="12" r="4" strokeWidth="2"></circle></svg>
                    <span className="text-xs font-black uppercase tracking-widest">Questions Solved</span>
                  </div>
                  <span className="text-3xl font-black text-[#1B2F2A]">150+</span>
                </div>

                {/* Rating */}
                <div className="bg-[#FDEAA8]/40 p-6 rounded-2xl border border-[#1B2F2A]/5">
                  <div className="flex items-center gap-2 mb-3 text-[#1B2F2A]/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                    <span className="text-xs font-black uppercase tracking-widest">Contest Rating</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-3xl font-black text-[#1B2F2A]">Active</span>
                    <span className="px-3 py-1 bg-[#1B2F2A]/5 rounded-full text-xs font-bold text-[#1B2F2A]/60">Weekly Participant</span>
                  </div>
                </div>

                {/* Level */}
                <div className="bg-[#FDEAA8]/40 p-6 rounded-2xl border border-[#1B2F2A]/5">
                  <div className="flex items-center gap-2 mb-3 text-[#1B2F2A]/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
                    <span className="text-xs font-black uppercase tracking-widest">Level</span>
                  </div>
                  <span className="text-3xl font-black text-[#1B2F2A]">Advanced</span>
                </div>

                {/* Submissions */}
                <div className="bg-[#FDEAA8]/40 p-6 rounded-2xl border border-[#1B2F2A]/5">
                  <div className="flex items-center gap-2 mb-3 text-[#1B2F2A]/70">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                    <span className="text-xs font-black uppercase tracking-widest">Badges</span>
                  </div>
                  <span className="text-3xl font-black text-[#1B2F2A]">2+</span>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 5. About */}
        <section id="about" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">About Me</h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>
          
          <div className="space-y-6 text-lg text-[#1B2F2A]/80 leading-relaxed font-medium max-w-4xl">
            <p>
              I am an <span className="text-[#E26546] font-serif font-bold text-2xl">AI Engineer</span> and <span className="text-[#E26546] font-serif font-bold text-2xl">Full-Stack Developer</span> passionate about turning ambitious ideas into working products. Over the last year, I have built 10+ AI Multi-Agent Systems and Full-Stack applications and shipped them on free platforms like Vercel, Render, Railway, and Hugging Face, taking ideas from scratch to production-ready MVPs. I love designing intelligent systems that do not just demonstrate AI capabilities, they solve real business problems, automate complex workflows, and create measurable impact.
            </p>
            <p>
              My work spans LLMs, Multi-Agent Architectures, RAG, AI Automation, Backend Systems, and Modern Full-Stack Development. Whether it is building autonomous AI workforces, developer tools, or enterprise automation platforms, I enjoy owning the complete engineering journey from architecture and backend infrastructure to AI orchestration and deployment.
            </p>
            <p>
              I am driven by curiosity and obsessed with building. Every project is an opportunity to learn something new, experiment with emerging technologies, and transform an idea into something people can actually use.
            </p>
            <p>
              When I am not coding, you will usually find me exploring cutting-edge AI research, contributing to open-source projects, or building the next product that pushes the boundaries of what AI can accomplish.
            </p>
          </div>
        </section>

       {/* 6. Education */}
        <section id="education" className="space-y-12">
          <div className="flex flex-col items-start">
            <h2 className="text-4xl font-serif font-black text-[#1B2F2A] tracking-tighter uppercase">Education</h2>
            <div className="h-1 w-full bg-[#1B2F2A] mt-4"></div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 md:gap-10 items-start max-w-4xl">
            {/* College Logo */}
            <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] border-[#E26546]/20 bg-white overflow-hidden shadow-sm flex items-center justify-center mt-1">
              {collegeImgError ? (
                <span className="text-3xl font-black text-[#1B2F2A]">🎓</span>
              ) : (
                <Image 
                  src="/college.png" 
                  alt="College Logo" 
                  width={96} 
                  height={96} 
                  className="object-contain p-2"
                  onError={() => setCollegeImgError(true)}
                />
              )}
            </div>
            
            {/* Education Details - Simple layout matching About section */}
            <div className="space-y-4">
              <div>
                <span className="text-[#E26546] font-black text-sm uppercase tracking-widest">2023 — 2027</span>
                <h3 className="text-3xl md:text-4xl font-serif font-black text-[#1B2F2A] mt-2 leading-tight">B.Tech Computer Science (AI & ML)</h3>
                <p className="text-xl font-bold text-[#1B2F2A]/80 mt-2">Dr. A.P.J. Abdul Kalam Technical University</p>
              </div>
              
              <div className="text-lg text-[#1B2F2A]/80 leading-relaxed font-medium space-y-3 pt-2">
                <p><span className="font-bold text-[#1B2F2A]">CGPA:</span> 7.1/10</p>
                <p><span className="font-bold text-[#1B2F2A]">Relevant Coursework:</span> Machine Learning, Artificial Intelligence, Database Management Systems, Operating Systems, Computer Networks, Data Structures & Algorithms.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="py-24 border-t-2 border-b-2 border-[#1B2F2A]/10 flex flex-col items-center text-center space-y-8 bg-[#FFFDF6] rounded-[3rem] shadow-sm">
          <h2 className="text-5xl font-serif font-black tracking-tighter uppercase text-[#1B2F2A]">Let's Connect.</h2>
          <p className="text-lg max-w-xl font-medium text-[#1B2F2A]/70">
            Whether you have a question, a project idea, or are <span className="text-[#E26546] font-bold">currently hiring</span>, I am always open to discussing new opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
            <a href="mailto:reeshumalik7@gmail.com" className="px-8 py-4 bg-[#E26546] text-[#FFFDF6] text-sm font-black  tracking-widest rounded-2xl transition-all hover:bg-[#1B2F2A] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(27,47,42,0.1)]">
              reeshumalik7@gmail.com
            </a>
            <a href="tel:+919548354477" className="px-8 py-4 bg-transparent text-[#1B2F2A] border-2 border-[#1B2F2A] text-sm font-black uppercase tracking-widest rounded-2xl transition-all hover:bg-[#1B2F2A] hover:text-[#FFFDF6] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(27,47,42,0.1)]">
              +91 95483 54477
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xl font-serif font-black tracking-tighter uppercase text-[#1B2F2A]">
            Ronak Malik.
          </p>
          <div className="flex gap-8">
             <a href="https://github.com/Ronak-Malik" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E26546] transition-colors">GitHub</a>
             <a href="https://www.linkedin.com/in/ronak-malik-047236285/" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E26546] transition-colors">LinkedIn</a>
             <a href="https://leetcode.com/u/Ronak_malik/" className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A] hover:text-[#E26546] transition-colors">LeetCode</a>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#1B2F2A]/50">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>

      {/* Resume Viewer Modal */}
      {isResumeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B2F2A]/80 p-4 sm:p-8 backdrop-blur-sm">
          <div className="bg-[#FDEAA8] w-full max-w-5xl h-full max-h-[90vh] flex flex-col border-2 border-[#1B2F2A] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b-2 border-[#1B2F2A] bg-[#FFFDF6]">
              <h3 className="font-serif font-black text-2xl text-[#1B2F2A]">Resume</h3>
              <div className="flex gap-4">
                <a 
                  href="/ronak_malik-resume.pdf" 
                  download 
                  className="px-6 py-2 bg-[#E26546] text-[#FFFDF6] text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#1B2F2A] transition-colors"
                >
                  Download
                </a>
                <button 
                  onClick={() => setIsResumeModalOpen(false)} 
                  className="px-6 py-2 bg-transparent text-[#1B2F2A] border-2 border-[#1B2F2A] text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#1B2F2A] hover:text-[#FFFDF6] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
            
            {/* Modal Body / PDF Viewer */}
            <div className="flex-grow w-full h-full p-4 bg-[#1B2F2A]/5">
               <iframe 
                 src="/ronak_malik-resume.pdf" 
                 className="w-full h-full border-2 border-[#1B2F2A]/10 rounded-xl bg-white" 
                 title="Resume PDF"
               ></iframe>
            </div>

          </div>
        </div>
      )}
      
    </div>
  );
}