"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Portfolio() {
    const [activeProject, setActiveProject] = useState<string | null>(null);
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
    const [collegeImgError, setCollegeImgError] = useState(false);

    // Typewriter Effect using roles from the resume
    const [typewriterText, setTypewriterText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(100);

    useEffect(() => {
        const words = [
            "Software Engineer", 
            "Full-Stack Developer", 
            "AI Engineer", 
            "GenAI Engineer", 
            "Agentic AI Engineer"
        ];
        let timer: NodeJS.Timeout;

        const handleType = () => {
            const i = loopNum % words.length;
            const fullText = words[i];

            setTypewriterText(
                isDeleting ?
                fullText.substring(0, typewriterText.length - 1) :
                fullText.substring(0, typewriterText.length + 1)
            );

            setTypingSpeed(isDeleting ? 40 : 100);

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

    const projects = [{
        id: "ai-microservices",
        title: "🛡️ AI Microservices Handler",
        image: "/ai-microservices.png",
        tech: "FastAPI, LangGraph, Groq, PostgreSQL, GitHub API",
        github: "https://github.com/Ronak-Malik/API-contract-negotiator",
        live: "https://drive.google.com/file/d/1UuLeHJ1RJPAI_5iZWyZ0TPHI8b_hlqqa/view",
        shortDesc: "Autonomous LangGraph multi-agent swarm enforcing Consumer-Driven Contract Testing.",
        overview: "An autonomous AI Agent Swarm acting as a CI/CD gateway. It intercepts GitHub PRs, analyzes microservice dependency graphs, and prevents breaking API changes in Microservices by negotiating step-by-step migration blueprints natively within developer workflows.",
        features: [
            "Autonomous Multi-Agent Swarm (Analyzer, Negotiator, Guardrail)",
            "GitHub PR Gatekeeping with dynamic commit status locks",
            "Stateful AI Reflection Loops via PostgreSQL Checkpointing",
            "Consumer-Driven Contract Registry mapping downstream impacts"
        ]
    }, {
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
    }, {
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
    }, {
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
    }, {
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
    }, {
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
    }];

    // Icon fallback for mapping
    const defaultIcon = (
        <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" opacity="0.2"/>
            <circle cx="12" cy="12" r="4"/>
        </svg>
    );

    const icons: Record<string, React.JSX.Element> = {
        "Python": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#3776AB]" fill="currentColor"><path d="M14.25.18c.9.15 1.92.34 2.55.5 2.14.54 3.03 1.5 3.32 3.12.14.77.16 2.37.04 3.1-.1.54-.25.86-.54 1.15-.3.3-.65.45-1.12.45h-3.4v-2.35c0-1.84-1.3-3.15-3.14-3.15H7.72V1.6C7.72.6 8.52.12 9.57.06c1.17-.06 3.73-.04 4.68.12zm-3.8 2.05c-.46 0-.82.35-.82.8s.36.8.82.8c.45 0 .8-.35.8-.8s-.35-.8-.8-.8zM4.1 6.54c-.6.1-1.2.25-1.74.5-1.8.82-2.3 2.12-2.3 4.2 0 1.9.36 2.8 1.48 3.52.4.25 1.05.42 1.83.5H6.8v2.36c0 1.83 1.3 3.14 3.13 3.14h4.25v1.4c0 1-.8 1.47-1.85 1.53-1.17.06-3.73.04-4.68-.13-.9-.15-1.92-.34-2.55-.5-2.14-.54-3.03-1.5-3.32-3.12-.14-.77-.16-2.37-.04-3.1.1-.54.25-.86.54-1.15.3-.3.65-.45 1.12-.45h3.4v2.35c0 1.84 1.3 3.15 3.14 3.15h4.25V17.5H9.95c-1.83 0-3.14-1.3-3.14-3.14V8.56c0-1.07.64-1.78 1.85-1.93l-4.56-.09zM13.55 19.8c.45 0 .8.35.8.8s-.35.8-.8.8c-.46 0-.82-.35-.82-.8s.36-.8.82-.8z" /></svg>,
        "JavaScript": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F7DF1E]" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.494.555-.66 1.14-.66.81 0 1.245.345 1.485 1.02l2.355-.84c-.496-1.545-1.845-2.22-3.84-2.22-2.16 0-3.66 1.05-3.66 2.925 0 1.515 1.05 2.37 3.39 3.09 1.185.39 1.545.72 1.605 1.29.045.435-.12.87-1.08.87-1.17 0-1.875-.525-2.1-1.395l-2.43.915c.495 1.935 2.385 2.76 4.605 2.76 2.355 0 3.825-1.095 3.825-3.09 0-.015 0-.03-.015-.045zM9.464 12.016v-6.9H6.434v8.835c0 1.935 1.155 3.015 3.42 3.015 1.635 0 2.505-.525 2.97-1.425l-2.055-1.38c-.285.525-.705.795-1.14.795-.69 0-.96-.405-.96-1.56v-4.14h.015z" /></svg>,
        "TypeScript": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#3178C6]" fill="currentColor"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 23.875 0H1.125zM12 18.062V15.22h-3.938v-5.626h4.313v5.625h2.437v2.843H12zm5.813-10.312c1.781 0 3.187.984 3.562 2.625h-2.437c-.188-.656-.656-.984-1.219-.984-.75 0-1.219.469-1.219 1.031 0 .656.469.844 1.5 1.125 1.594.375 2.625 1.125 2.625 2.625 0 1.688-1.406 2.813-3.188 2.813-2.062 0-3.562-1.031-3.937-2.813h2.437c.281.844.844 1.219 1.5 1.219.844 0 1.312-.469 1.312-1.125 0-.75-.469-.938-1.594-1.219-1.594-.469-2.531-1.125-2.531-2.531 0-1.5 1.313-2.766 3.188-2.766z" /></svg>,
        "Java": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#5382A1]" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3M10 1v3M14 1v3" /></svg>,
        "LangChain": <svg className="w-6 h-6 text-[#3178C6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
        "LangGraph": <svg className="w-6 h-6 text-[#E26546]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>,
        "Retrieval-Augmented Generation (RAG)": <svg className="w-6 h-6 text-[#E05D3A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>,
        "React.js": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#61DAFB]" fill="currentColor"><path d="M11.854 22.251c-4.482 0-8.236-2.187-9.52-5.187.643-1.63 2.215-3.033 4.298-3.999 1.488-.691 3.235-1.111 5.093-1.218v-.002c1.944.092 3.766.52 5.312 1.233 2.05.944 3.6 2.316 4.26 3.916-1.246 3.056-5.068 5.257-9.443 5.257zm-5.69-2.09c1.558 1.011 3.528 1.59 5.69 1.59 1.948 0 3.73-.497 5.202-1.365a7.994 7.994 0 0 1-5.202 1.866 7.994 7.994 0 0 1-5.69-2.091zm10.748-4.996c-1.362-.647-3.003-1.054-4.793-1.166v-.002c-1.895.101-3.627.525-5.061 1.196-1.748.816-3.053 2.001-3.606 3.324a7.994 7.994 0 0 0 3.606 1.859c1.558 1.011 3.528 1.59 5.69 1.59 1.948 0 3.73-.497 5.202-1.365a7.994 7.994 0 0 0-1.038-6.636zM11.854 1.749c4.482 0 8.236 2.187 9.52 5.187-.643 1.63-2.215 3.033-4.298 3.999-1.488.691-3.235 1.111-5.093 1.218v.002c-1.944-.092-3.766-.52-5.312-1.233-2.05-.944-3.6-2.316-4.26-3.916 1.246-3.056 5.068-5.257 9.443-5.257zm5.69 2.09c-1.558-1.011-3.528-1.59-5.69-1.59-1.948 0-3.73.497-5.202 1.365a7.994 7.994 0 0 1 5.202-1.866 7.994 7.994 0 0 1 5.69 2.091zm-10.748 4.996c1.362.647 3.003 1.054 4.793 1.166v.002c1.895-.101 3.627-.525 5.061-1.196 1.748-.816 3.053-2.001 3.606-3.324a7.994 7.994 0 0 0-3.606-1.859c-1.558-1.011-3.528-1.59-5.69-1.59-1.948 0-3.73.497-5.202 1.365a7.994 7.994 0 0 0 1.038 6.636zM5.525 6.03c.532-1.22 1.7-2.327 3.23-3.09 1.488-.737 3.235-1.157 5.099-1.233.15-.005.3-.008.451-.008 4.453 0 8.243 2.187 9.53 5.187.633 1.455.512 3.076-.328 4.61-1.328 2.42-4.04 4.14-7.53 4.908a8.03 8.03 0 0 1-1.077 4.147c-1.246 3.056-5.068 5.257-9.443 5.257-.655 0-1.294-.06-1.91-.173A7.99 7.99 0 0 1 5.525 6.03zm12.95 5.97c1.328-2.42 1.449-4.041.816-5.496-1.246-3.056-5.068-5.257-9.443-5.257a7.99 7.99 0 0 0-3.921 1.017c-1.53-.763-2.698-1.87-3.23-3.09-.633-1.455-.512-3.076.328-4.61 1.328 2.42 4.04 4.14 7.53 4.908a8.03 8.03 0 0 0 1.077-4.147c1.246-3.056 5.068-5.257 9.443-5.257a7.99 7.99 0 0 0 3.921-1.017c1.53-.763 2.698-1.87 3.23-3.09-.633-1.455-.512-3.076.328-4.61-1.328-2.42-4.04-4.14-7.53-4.908z" /></svg>,
        "Next.js": <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M11.983 23.955c6.623 0 11.983-5.36 11.983-11.977C23.966 5.358 18.606 0 11.983 0 5.36 0 0 5.358 0 11.978c0 6.617 5.36 11.977 11.983 11.977zm-.59-16.744h1.705l6.452 9.946-1.42 1.054-5.032-7.753v7.753h-1.705V7.21zm-2.073 7.753H7.615v-1.761h1.705v1.761zm0-3.064H7.615V10.14h1.705v1.759zm0-3.065H7.615V7.21h1.705v1.625z" /></svg>,
        "Tailwind CSS": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#38B2AC]" fill="currentColor"><path d="M12.001,4.8c-3.208,0-5.455,1.561-6.741,4.683c1.286-2.081,2.889-2.731,4.814-1.949 c1.114,0.453,1.909,1.267,2.784,2.164c1.332,1.365,2.81,2.881,6.386,2.881c3.208,0,5.455-1.561,6.741-4.683 c-1.286,2.081-2.889,2.731-4.814,1.949c-1.114-0.453-1.909-1.267-2.784-2.164C17.054,6.316,15.576,4.8,12.001,4.8z M5.259,11.378 c-3.208,0-5.455,1.561-6.741,4.683c1.286-2.081,2.889-2.731,4.814-1.949c1.114,0.453,1.909,1.267,2.784,2.164 c1.332,1.365,2.81,2.881,6.386,2.881c3.208,0,5.455-1.561,6.741-4.683c-1.286,2.081-2.889,2.731-4.814,1.949 c-1.114-0.453-1.909-1.267-2.784-2.164C10.312,12.894,8.834,11.378,5.259,11.378z" /></svg>,
        "Node.js": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#339933]" fill="currentColor"><path d="M11.87 0a1.134 1.134 0 0 0-.585.16L1.13 6.02A1.187 1.187 0 0 0 .546 7.03v10a1.168 1.187 0 0 0 .584 1.01l10.155 5.86a1.134 1.134 0 0 0 1.17 0l10.155-5.86a1.168 1.187 0 0 0 .584-1.01v-10a1.168 1.187 0 0 0-.584-1.01L12.455.16A1.134 1.134 0 0 0 11.87 0zm.116 3.65c.343 0 .61.272.61.615 0 .343-.267.615-.61.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zm-2.457.77a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zm4.896 0c.343 0 .615.272.615.615 0 .343-.272.615-.615.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM7.054 5.96a.616.616 0 0 1 .615.615c0 .343-.272.615-.615.615A.616.616 0 0 1 6.44 6.575c0-.343.272-.615.614-.615zm9.658 0a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM4.58 7.502a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615zM19.186 7.5a.616.616 0 0 1 .614.615c0 .343-.271.615-.614.615a.616.616 0 0 1-.614-.615c0-.343.271-.615.614-.615zM2.87 9.878a.616.616 0 0 1 .615.615c0 .343-.272.615-.615.615a.616.616 0 0 1-.614-.615c0-.343.271-.615.614-.615zm17.962 0c.343 0 .614.272.614.615 0 .343-.271.615-.614.615a.616.616 0 0 1-.615-.615c0-.343.272-.615.615-.615z" /></svg>,
        "Express.js": <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 21.6c-5.302 0-9.6-4.298-9.6-9.6S6.698 2.4 12 2.4s9.6 4.298 9.6 9.6-4.298 9.6-9.6 9.6zM8.4 14.4h-2.4v-4.8h2.4c1.325 0 2.4 1.075 2.4 2.4s-1.075 2.4-2.4 2.4zm0-3.6h-1.2v2.4h1.2c.663 0 1.2-.537 1.2-1.2s-.537-1.2-1.2-1.2zm6.6 3.6h-1.2l-1.2-2.4h-.6v2.4h-1.2v-4.8h1.8c1.325 0 2.4 1.075 2.4 2.4 0 .93-.526 1.733-1.31 2.15l1.31 2.65zm-1.8-3.6h-.6v1.2h.6c.331 0 .6-.269.6-.6s-.269-.6-.6-.6z" /></svg>,
        "MongoDB": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#47A248]" fill="currentColor"><path d="M12 0C7.2 0 5 4.3 5 8c0 4 3 6.5 4.5 10-.5 1-1.5 2-1.5 2h2c1.5 0 3-1 3-3 0 2 1.5 3 3 3h2s-1-1-1.5-2c1.5-3.5 4.5-6 4.5-10 0-3.7-2.2-8-7-8z" /></svg>,
        "Docker": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#2496ED]" fill="currentColor"><path d="M11.968 0C5.36 0 0 5.36 0 11.968s5.36 11.968 11.968 11.968 11.968-5.36 11.968-11.968S18.576 0 11.968 0zm-3.3 16.5c-1.32 0-2.4-.44-3.19-1.32-.79-.88-1.18-1.98-1.18-3.3s.39-2.42 1.18-3.3c.79-.88 1.87-1.32 3.19-1.32 1.32 0 2.4.44 3.19 1.32.79.88 1.18 1.98 1.18 3.3s-.39 2.42-1.18 3.3c-.79.88-1.87 1.32-3.19 1.32zm8.58-1.32c-.79.88-1.87 1.32-3.19 1.32s-2.4-.44-3.19-1.32c-.79-.88-1.18-1.98-1.18-3.3s.39-2.42 1.18-3.3c.79-.88 1.87-1.32 3.19-1.32 1.32 0 2.4.44 3.19 1.32.79.88 1.18 1.98 1.18 3.3s-.39 2.42-1.18 3.3z" /></svg>,
        "Git": <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F05032]" fill="currentColor"><path d="M23.546 10.93L13.067.452a1.458 1.458 0 0 0-2.062 0L8.528 2.929l3.053 3.053a2.155 2.155 0 0 1 1.764 1.107 2.164 2.164 0 0 1-1.077 2.912l.628 3.542a2.16 2.16 0 0 1 2.378 1.472 2.16 2.16 0 0 1-2.909 2.584 2.156 2.156 0 0 1-1.393-2.31l-.647-3.66a2.16 2.16 0 0 1-2.278-1.579L5.05 7.153 1.452 10.93a1.458 1.458 0 0 0 0 2.062l10.478 10.478a1.458 1.458 0 0 0 2.062 0l9.554-9.554a1.458 1.458 0 0 0 0-2.062z" /></svg>,
    };

    // Dark theme button styles
    const primaryBtnClass = "relative px-8 py-3.5 text-sm font-bold text-white uppercase tracking-widest bg-blue-600 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] active:translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2";
    const secondaryBtnClass = "relative px-8 py-3.5 text-sm font-bold text-blue-400 uppercase tracking-widest bg-transparent border-2 border-blue-500/50 rounded-xl hover:bg-blue-900/30 hover:border-blue-400 active:translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2";

    return (
        <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 scroll-smooth overflow-x-hidden">

            {/* Navigation - Dark Theme */}
            <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 shadow-sm">
                <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center overflow-x-auto no-scrollbar">
                    <a href="#" className="font-serif font-black text-2xl text-blue-500 tracking-tighter shrink-0 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                        Ronak Malik
                    </a>
                    <div className="flex space-x-8 text-sm font-bold uppercase tracking-widest text-slate-400 whitespace-nowrap px-4">
                        <a href="#projects" className="hover:text-white transition-colors duration-300">
                            Work
                        </a>
                        <a href="#tech" className="hover:text-white transition-colors duration-300">
                            Tech
                        </a>
                        <a href="#problem-solving" className="hover:text-white transition-colors duration-300">
                            Stats
                        </a>
                        <a href="#about" className="hover:text-white transition-colors duration-300">
                            About
                        </a>
                    </div>
                </nav>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-20 space-y-32 relative z-10">

                {/* 1. Hero Section & Summary */}
                <section id="hero" className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative">
                    <div className="space-y-8 flex-1 text-left relative z-10">
                        {/* Make "Actively Open To Roles" Green */}
                        <div className="inline-block bg-emerald-950/40 border border-emerald-500/40 px-5 py-2 text-xs font-bold tracking-[0.1em] uppercase text-emerald-400 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                            🚀 Actively Open To Roles
                        </div>

                        {/* Fixed Typewriter Height with white text */}
                        <div className="space-y-4 min-h-[5rem] lg:min-h-[6rem] flex flex-col justify-center">
                            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-serif font-black text-white leading-[1.1] tracking-tight">
                                <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] inline-block">
                                    {typewriterText}
                                    <span className="animate-pulse border-r-4 border-white ml-1"></span>
                                </span>
                            </h1>
                        </div>

                        {/* Distinct Tag Highlights */}
                        <div className="flex flex-wrap gap-3 pt-2 pb-2">
                            {["Agentic AI", "Generative AI", "MERN Stack", "Next.js"].map((tag) => (
                                <span key={tag} className="px-4 py-1.5 bg-[#0a0a0a] border border-blue-500/30 text-blue-300 text-[11px] font-bold uppercase tracking-widest rounded-lg shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Featured Highlight Summary using provided resume details */}
                        <div className="text-lg text-slate-300 leading-relaxed font-medium bg-[#0f0f0f] p-6 rounded-2xl border border-white/5 shadow-md border-l-[6px] border-l-blue-600">
                            <p>
                                I am Ronak Malik, a <strong className="text-white font-semibold">Final-year Computer Science (AI & ML) engineer</strong> who has built <strong className="text-white font-semibold">10+ AI multi-agent systems and full-stack applications</strong>, taking ideas from scratch to <strong className="text-white font-semibold">production-ready MVPs</strong> with real deployment, authentication, and CI/CD.
                                <br></br> Hands-on experience with <strong className="text-white font-semibold">Agentic AI</strong> (LangGraph, LangChain, multi-agent orchestration, RAG) and <strong className="text-white font-semibold">Full-Stack Engineering</strong> (MERN, Next.js).
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button onClick={() => setIsResumeModalOpen(true)} className={primaryBtnClass}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                View Resume
                            </button>

                            {/* Added LinkedIn button here */}
                            <a href="https://www.linkedin.com/in/ronak-malik-047236285/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                                LinkedIn
                            </a>
                            <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                                LeetCode
                            </a>
                            <a href="https://github.com/Ronak-Malik" target="_blank" rel="noreferrer" className={secondaryBtnClass}>
                                GitHub
                            </a>
                        </div>
                    </div>

                    {/* Simple Static Profile Image */}
                    <div className="flex-shrink-0 relative md:block hidden pt-4 z-10">
                        <div className="w-72 h-72 relative">
                            <div className="absolute inset-0 bg-blue-900/40 rounded-full transform translate-x-4 translate-y-4 blur-xl"></div>
                            <div className="w-full h-full overflow-hidden rounded-full border-4 border-slate-800 shadow-2xl relative z-10 bg-[#0a0a0a]">
                                <Image src="/profile.jpeg" alt="Ronak Malik" width={288} height={288} className="object-cover w-full h-full" priority />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Featured Projects - Dark Clean Cards */}
                <section id="projects" className="space-y-12">
                    <div className="flex flex-col items-center text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-white tracking-tight">
                            Selected Work
                        </h2>
                        <p className="text-slate-400 font-medium mt-3 max-w-2xl text-lg">
                            Production-grade applications and autonomous AI systems engineered for real-world impact.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, idx) => (
                            <div key={project.id} className="group relative rounded-2xl bg-[#0f0f0f] shadow-lg hover:shadow-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 overflow-hidden flex flex-col">
                                {/* Image Header */}
                                <div className="relative w-full h-48 bg-[#050505] overflow-hidden border-b border-white/5">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority={idx < 3}
                                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent opacity-90"></div>
                                    <div className="absolute top-4 right-4 flex gap-2 z-10">
                                        {project.live && (
                                            <a href={project.live} target="_blank" rel="noreferrer" className="w-9 h-9 bg-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition-colors border border-white/10 shadow-sm">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                                </svg>
                                            </a>
                                        )}
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="w-9 h-9 bg-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-300 hover:bg-white hover:text-black transition-colors border border-white/10 shadow-sm">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="p-6 flex-grow space-y-3">
                                    <h3 className="text-xl font-bold text-white leading-tight">{project.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{project.shortDesc}</p>
                                </div>

                                <div className="px-6 pb-6 mt-auto">
                                    <button onClick={() => setActiveProject(activeProject === project.id ? null : project.id)} className="w-full py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-200 rounded-lg flex justify-center items-center gap-2 bg-slate-800 text-slate-300 border border-white/5 hover:bg-slate-700 hover:text-white">
                                        {activeProject === project.id ? 'Close Details' : 'Deep Dive'}
                                        <svg className={`w-4 h-4 transition-transform duration-300 ${activeProject === project.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Expanding Deep Dive */}
                                <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-[#0a0a0a] ${activeProject === project.id ? 'max-h-[1000px] opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 border-t-0'}`}>
                                    <div className="p-6 space-y-5">
                                        <div>
                                            <h4 className="text-blue-500 font-bold text-xs uppercase tracking-wider mb-2">Overview</h4>
                                            <p className="text-sm leading-relaxed text-slate-300">{project.overview}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-blue-500 font-bold text-xs uppercase tracking-wider mb-2">Engineering Highlights</h4>
                                            <ul className="space-y-1.5">
                                                {project.features.map((feature, fi) => (
                                                    <li key={fi} className="text-sm leading-relaxed text-slate-300 flex items-start gap-2">
                                                        <span className="text-blue-500 font-bold mt-0.5">•</span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="pt-2 flex flex-wrap gap-2">
                                            {project.tech.split(', ').map((t, ti) => (
                                                <span key={ti} className="px-2.5 py-1 bg-black border border-white/10 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-md">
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

                {/* 3. Tech Stack - Listed Exactly From Resume */}
                <section id="tech" className="space-y-12">
                    <div className="flex flex-col items-center text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-white tracking-tight">
                            Technical Skills
                        </h2>
                        <p className="text-slate-400 font-medium mt-3 max-w-2xl text-lg">
                            The ecosystem I use to engineer robust, AI-native applications.[cite: 1]
                        </p>
                    </div>

                    <div className="space-y-10">
                        {[
                            { title: "Generative AI & Agentic AI", items: ["LangChain", "LangGraph", "Retrieval-Augmented Generation (RAG)", "FAISS", "Hugging Face Embeddings", "Vector Databases", "Prompt Engineering", "LLM Integration", "Tool Calling", "AI Agents", "Multi-Agent Orchestration", "Memory Management", "AI Workflow Automation"] },
                            { title: "Frontend Development", items: ["Next.js", "React.js", "Tailwind CSS", "Redux Toolkit", "ShadCN UI", "React Hook Form", "Zod Validation", "Responsive Web Design"] },
                            { title: "Backend Development", items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "NextAuth (OAuth)", "JWT", "WebSockets", "REST APIs", "FastAPI", "GraphQL", "OpenAPI", "Microservices", "Upstash Redis", "Nodemailer", "Rate Limiting"] },
                            { title: "Programming Languages", items: ["Python", "JavaScript", "TypeScript", "Java"] },
                            { title: "DevOps & Tools", items: ["Docker", "Git", "GitHub Actions (CI/CD)", "n8n (Workflow Automation)", "Cloudinary", "Postman", "Vercel"] }
                        ].map((category) => (
                            <div key={category.title}>
                                <h3 className="font-bold text-slate-300 text-lg mb-4 uppercase tracking-widest border-l-4 border-blue-500 pl-3">
                                    {category.title}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {category.items.map((skillName) => (
                                        <div key={skillName} className="flex items-center gap-2.5 px-4 py-2.5 bg-[#0f0f0f] rounded-xl border border-white/5 shadow-sm hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all duration-200 cursor-default">
                                            <div className="flex-shrink-0">
                                                {icons[skillName] || defaultIcon}
                                            </div>
                                            <span className="font-semibold text-sm text-slate-300">
                                                {skillName}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. Problem Solving - Dark Clean Card */}
                <section id="problem-solving" className="space-y-10">
                    <div className="flex flex-col items-center text-center">
                        <h2 className="text-4xl md:text-5xl font-serif font-black text-white tracking-tight">
                            Algorithmic Excellence
                        </h2>
                        <p className="text-slate-400 font-medium mt-3 max-w-2xl text-lg">
                            Building a strong foundation in data structures and optimization.
                        </p>
                    </div>

                    <div className="w-full max-w-4xl mx-auto">
                        <div className="p-8 md:p-10 bg-[#0f0f0f] rounded-3xl border border-white/5 shadow-xl">
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center border border-white/10 shadow-inner">
                                        <svg className="w-7 h-7 text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.4)]" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114l5.313-5.693a.522.522 0 0 1 .744-.012l.012.012l6.32 6.196a1.38 1.38 0 0 0 1.954-.002 1.377 1.377 0 0 0 0-1.95l-6.321-6.196A1.372 1.372 0 0 0 13.483 0zm4.512 11.23a1.377 1.377 0 0 0-1.374 1.378 1.376 1.376 0 0 0 1.374 1.374h5.275a1.376 1.376 0 0 0 1.374-1.374 1.377 1.377 0 0 0-1.374-1.378h-5.275z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">LeetCode</h3>
                                        <p className="text-blue-400 font-medium tracking-wide mt-0.5 text-sm drop-shadow-md">
                                            @Ronak_malik
                                        </p>
                                    </div>
                                </div>

                                <a href="https://leetcode.com/u/Ronak_malik/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 bg-black flex items-center justify-center hover:bg-blue-600 hover:border-transparent transition-colors text-slate-400 hover:text-white shadow-md">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { label: "Questions Solved", value: "150+", subtext: null, icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2"></circle><circle cx="12" cy="12" r="4" strokeWidth="2"></circle></svg> },
                                    { label: "Contest Rating", value: "Active", subtext: "Weekly Participant", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
                                    { label: "Level", value: "Advanced", subtext: null, icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg> },
                                    { label: "Badges", value: "2+", subtext: null, icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg> }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-black p-5 rounded-xl border border-white/5 hover:border-blue-500/30 transition-colors">
                                        <div className="flex items-center gap-2 mb-2 text-blue-400">
                                            {stat.icon}
                                            <span className="text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                                        </div>
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-2xl font-black text-white">{stat.value}</span>
                                            {stat.subtext && <span className="px-2.5 py-1 bg-blue-950/50 border border-blue-500/20 rounded-md text-[10px] font-bold text-blue-300">{stat.subtext}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. About */}
                <section id="about" className="space-y-8">
                    <div className="flex flex-col items-start">
                        <h2 className="text-4xl font-serif font-black text-white tracking-tight uppercase">
                            About Me
                        </h2>
                        <div className="h-1 w-20 bg-blue-500 mt-3 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    </div>

                    <div className="space-y-5 text-lg text-slate-300 leading-relaxed font-medium max-w-4xl p-8 bg-[#0f0f0f] rounded-3xl border border-white/5 shadow-lg">
                        <p>
                            I am an <strong className="text-blue-400 font-semibold">AI Engineer</strong> and <strong className="text-blue-400 font-semibold">Full-Stack Developer</strong> passionate about turning ambitious ideas into working products. Over the last year, I have built 10+ AI Multi-Agent Systems and Full-Stack applications and shipped them on platforms like Vercel, Render, Railway, and Hugging Face, taking ideas from scratch to production-ready MVPs. I love designing intelligent systems that do not just demonstrate AI capabilities, they solve real business problems, automate complex workflows, and create measurable impact.
                        </p>
                        <p>
                            My work spans LLMs, Multi-Agent Architectures, RAG, AI Automation, Backend Systems, and Modern Full-Stack Development. Whether it is building autonomous AI workforces, developer tools, or enterprise automation platforms, I enjoy owning the complete engineering journey from architecture and backend infrastructure to AI orchestration and deployment.
                        </p>
                        <p>
                            I am driven by curiosity and obsessed with building. Every project is an opportunity to learn something new, experiment with emerging technologies, and transform an idea into something people can actually use.
                        </p>
                    </div>
                </section>

                {/* 6. Education */}
                <section id="education" className="space-y-8">
                    <div className="flex flex-col items-start">
                        <h2 className="text-4xl font-serif font-black text-white tracking-tight uppercase">
                            Education
                        </h2>
                        <div className="h-1 w-20 bg-blue-500 mt-3 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 md:gap-8 items-start max-w-4xl p-8 bg-[#0f0f0f] rounded-3xl border border-white/5 shadow-lg">
                        <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/10 bg-black overflow-hidden flex items-center justify-center mt-1">
                            {collegeImgError ? <span className="text-4xl">🎓</span> : <Image src="/college.png" alt="College Logo" width={96} height={96} className="object-contain p-2" onError={() => setCollegeImgError(true)} />}
                        </div>

                        <div className="space-y-3">
                            <div>
                                <span className="text-blue-500 font-bold text-sm uppercase tracking-widest drop-shadow-[0_0_5px_rgba(59,130,246,0.3)]">
                                    2023—2027
                                </span>
                                <h3 className="text-2xl md:text-3xl font-serif font-black text-white mt-1 leading-tight">
                                    B.Tech Computer Science (AI & ML)
                                </h3>
                                <p className="text-lg font-semibold text-slate-400 mt-1">
                                    Dr.A.P.J.Abdul Kalam Technical University
                                </p>
                            </div>

                            <div className="text-base text-slate-400 leading-relaxed space-y-2 pt-2">
                                <p><strong className="text-slate-200">CGPA:</strong> 7.1/10</p>
                                <p><strong className="text-slate-200">Relevant Coursework:</strong> Machine Learning, Artificial Intelligence, Database Management Systems, Operating Systems, Computer Networks, Data Structures & Algorithms.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Contact */}
                <section id="contact" className="py-20 flex flex-col items-center text-center space-y-6 bg-[#0a0a0a] rounded-[3rem] shadow-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none"></div>

                    <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight uppercase text-white relative z-10">
                        Let's Connect.
                    </h2>
                    <p className="text-lg max-w-xl font-medium text-slate-400 px-4 relative z-10">
                        Whether you have a question, a project idea, or are <strong className="text-blue-400">currently hiring</strong>, I am always open to discussing new opportunities.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-5 pt-6 w-full px-6 max-w-lg relative z-10">
                        <a href="mailto:reeshumalik7@gmail.com" className="w-full sm:w-auto relative px-8 py-3.5 text-sm font-bold text-white tracking-widest bg-blue-600 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all duration-200">
                            reeshumalik7@gmail.com
                        </a>
                        <a href="tel:+919548354477" className="w-full sm:w-auto relative px-8 py-3.5 text-sm font-bold text-blue-400 uppercase tracking-widest bg-transparent border-2 border-blue-600 rounded-xl hover:bg-blue-900/30 transition-all duration-200">
                            Call Me
                        </a>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="py-10 border-t border-white/10 bg-black mt-16">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xl font-serif font-black tracking-tighter uppercase text-white drop-shadow-md">
                        Ronak Malik.
                    </p>
                    <div className="flex gap-8">
                        <a href="https://github.com/Ronak-Malik" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-400 transition-colors">
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/ronak-malik-047236285/" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-400 transition-colors">
                            LinkedIn
                        </a>
                        <a href="https://leetcode.com/u/Ronak_malik/" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-blue-400 transition-colors">
                            LeetCode
                        </a>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-600">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>
            </footer>

            {/* RESUME MODAL - Expanded with fixed heights */}
            {isResumeModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md transition-opacity">
                    {/* Max-w-6xl for wider view, h-[90vh] enforces it takes up almost all screen height */}
                    <div className="bg-[#0f0f0f] w-full max-w-5xl h-[90vh] flex flex-col border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.8 17.6c-.6.6-1.5 1-2.4 1.1-.9.1-1.8-.2-2.5-.7-.3-.2-.5-.5-.8s.2-.5.5-.6c.2 0 .5-.1.8-.1.7 0 1.4.3 1.9.8.4.4.8 1.1.9 1.7.1.6 0 1.2-.2 1.8-.1.2-.3.4-.5.4h-.2zm5.7-1.1c-.8.8-2 1.4-3.3 1.6-1.2.2-2.5.1-3.6-.3-.3-.1-.5-.3-.5-.6 0-.3.2-.5.5-.6.3-.1.7-.1 1-.1 1 0 1.9.4 2.6 1 .7.6 1.1 1.4 1.3 2.3.1.8 0 1.6-.3 2.4-.1.3-.4.5-.6.5h-.2zm2.1-4c-.5.5-1.2.8-2 .9-.7.1-1.5-.1-2.1-.5-.2-.1-.4-.4-.4-.6s.2-.4.4-.5c.2 0 .4 0 .6-.1.6 0 1.1.2 1.5.6.3.3.6.8.7 1.3.1.5 0 1-.2 1.5-.1.2-.3.3-.5.3h-.2zm-3.3-6.6c-.8.8-1.9 1.4-3.2 1.6-1.1.2-2.3.1-3.4-.3-.3-.1-.5-.3-.5-.6 0-.3.2-.5.5-.6.3-.1.6-.1.9-.1.9 0 1.8.4 2.5 1 .6.6 1 1.4 1.1 2.3.1.8 0 1.6-.3 2.4-.1.3-.4.5-.6.5h-.2z" />
                                </svg>
                                <h3 className="font-sans font-bold text-white">
                                    Ronak Malik - Resume.pdf
                                </h3>
                            </div>
                            <div className="flex items-center gap-3">
                                <a href="/ronak_malik-resume.pdf" download className="px-4 py-2 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-blue-500 transition-colors shadow-[0_0_10px_rgba(37,99,235,0.3)]">
                                    Download
                                </a>
                                <button onClick={() => setIsResumeModalOpen(false)} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* flex-grow with h-full ensures iframe takes available height space */}
                        <div className="flex-grow w-full h-full bg-[#0a0a0a]">
                            {/* added #view=FitH to force horizontal stretch across standard desktop browsers */}
                            <iframe src="/ronak_malik-resume.pdf#view=FitH" className="w-full h-full border-0 bg-white" title="Resume PDF"></iframe>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}