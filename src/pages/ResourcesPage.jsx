import React, { useState } from 'react';
import { BookOpen, FileText, Layout, PlayCircle, Search, ArrowRight, ExternalLink, Mail, CheckCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const ResourcesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { title: "Technical Docs", desc: "Comprehensive guides for every feature and API configuration.", icon: <FileText className="size-8 text-p1" />, to: '/features' },
        { title: "Masterclass", desc: "Advanced step-by-step guides to master Xora across your enterprise.", icon: <PlayCircle className="size-8 text-p2" />, to: '/dashboard' },
        { title: "UI Patterns", desc: "Ready-to-use workflows and UI templates for your dashboards.", icon: <Layout className="size-8 text-p3" />, to: '/enterprise' },
        { title: "Value Cases", desc: "Real-world examples of how top companies scale with Xora AI.", icon: <BookOpen className="size-8 text-p1" />, to: '/solutions' },
    ];

    const featuredPosts = [
        { title: "Global AI Scale: Challenges in 2026", date: "Jan 24, 2026", category: "Technical", image: "/images/feature-1.png", readTime: "12 min", to: '/features' },
        { title: "Workflow Orchestration Best Practices", date: "Feb 02, 2026", category: "Business", image: "/images/feature-2.png", readTime: "8 min", to: '/solutions' },
        { title: "Security Protocols in Distributed Clouds", date: "Feb 15, 2026", category: "Strategy", image: "/images/hero.png", readTime: "15 min", to: '/security' },
    ];

    const documentationLinks = [
        { label: "Authentication", to: "/security" },
        { label: "Model Training", to: "/features" },
        { label: "Data Compliance", to: "/security" },
        { label: "Global CDN Setup", to: "/solutions" },
        { label: "Custom API Tokens", to: "/dashboard" },
        { label: "Enterprise IAM Support", to: "/enterprise" },
    ];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Resource Header */}
                <div className="text-center mb-32">
                    <p className="caption text-p2 tracking-[0.3em]">Knowledge Base</p>
                    <h1 className="h1 mb-10 italic uppercase font-black bg-gradient-to-r from-p1 to-p2 bg-clip-text text-transparent leading-[0.95]">
                        Knowledge <br className="max-md:hidden" /> acceleration
                    </h1>
                    <p className="body-1 text-p4 mb-16 max-w-3xl mx-auto px-6">
                        Everything your team needs to effectively integrate, manage, and scale with
                        Xora's enterprise ecosystem.
                    </p>

                    <div className="relative max-w-3xl mx-auto group">
                        <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-p4 group-focus-within:text-p1 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search through 2,500+ documentation articles..."
                            className="w-full p-8 pl-20 bg-s2 border-2 border-s3 rounded-[2.5rem] outline-none focus:border-p1 transition-all text-xl shadow-2xl"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Categories Section */}
                <div className="flex justify-between items-end mb-16">
                    <h3 className="h3 italic uppercase font-black">Strategic Hubs</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
                    {categories.map((c, i) => (
                        <Link to={c.to} key={i} className="p-10 border-2 border-s3 rounded-[3.5rem] bg-g7 hover:border-p1 transition-all group flex flex-col items-center text-center relative overflow-hidden">
                            <div className="relative z-2">
                                <div className="p-6 bg-s1 rounded-[2rem] w-fit mb-8 border border-s4 group-hover:bg-p1/10 group-hover:border-p1/50 transition-all">
                                    {c.icon}
                                </div>
                                <h4 className="h5 mb-4 group-hover:text-p1 transition-colors">{c.title}</h4>
                                <p className="small-1 text-p4 mb-10 flex-1 leading-relaxed opacity-80">{c.desc}</p>
                                <span className="p-4 px-8 border-2 border-s4 rounded-2xl group-hover:border-p1 group-hover:text-p1 transition-all uppercase tracking-widest font-black text-xs inline-flex items-center gap-2">
                                    Enter Hub <ChevronRight className="size-4" />
                                </span>
                            </div>
                            <div className="absolute top-0 right-0 w-1/2 h-full g9 opacity-30 z-1" />
                        </Link>
                    ))}
                </div>

                {/* Documentation Quick Links */}
                <div className="mb-40 grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
                    <div className="lg:col-span-1">
                        <h3 className="h3 italic uppercase font-black mb-6">Quick Specs</h3>
                        <p className="body-3 text-p4 mb-10">Access the most common technical documentation modules for rapid implementation and deployment.</p>
                        <Link to="/enterprise" className="flex items-center gap-3 text-p1 font-bold uppercase tracking-widest hover:gap-6 transition-all duration-300">
                            All Documentation <ArrowRight />
                        </Link>
                    </div>
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {documentationLinks.map((link, i) => (
                            <Link to={link.to} key={i} className="p-6 border-2 border-s3 rounded-[2rem] bg-s2/30 backdrop-blur-sm flex items-center gap-4 hover:border-p2 hover:bg-s2 transition-all cursor-pointer group">
                                <CheckCircle className="text-p3 size-5 group-hover:text-p1 transition-colors" />
                                <span className="base-bold text-p4 group-hover:text-p5 transition-colors">{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Featured Insight Section */}
                <div className="flex justify-between items-center mb-16">
                    <h3 className="h3 italic uppercase font-black">Featured Insights</h3>
                    <Link to="/enterprise" className="text-p2 flex items-center gap-2 hover:text-p1 transition-all uppercase tracking-widest font-bold">View all articles <ExternalLink size={18} /></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-40">
                    {featuredPosts.map((post, i) => (
                        <Link to={post.to} key={i} className="rounded-[4rem] border-2 border-s3 overflow-hidden bg-g7 group hover:border-p1 transition-all duration-500 hover:-translate-y-2">
                            <div className="h-64 overflow-hidden relative">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-6 left-6 p-2 px-6 bg-p3/90 backdrop-blur-md text-s5 rounded-full small-2 uppercase font-black">{post.category}</div>
                            </div>
                            <div className="p-10">
                                <div className="flex justify-between items-center mb-6">
                                    <p className="small-compact text-p4 uppercase tracking-[0.2em]">{post.date}</p>
                                    <p className="small-compact text-p1 uppercase tracking-widest font-black">{post.readTime}</p>
                                </div>
                                <h4 className="h5 mb-10 group-hover:text-p1 transition-colors leading-tight">{post.title}</h4>
                                <span className="text-p1 flex items-center gap-3 font-inter font-black uppercase tracking-tighter text-lg group-hover:gap-5 transition-all">
                                    Read article <ArrowRight className="size-6" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
                    <Link to="/features" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Learning Path</p>
                        <h4 className="h6 text-p5 mb-3">Platform Foundations</h4>
                        <p className="body-3 text-p4">Start with architecture fundamentals, security baselines, and product capabilities.</p>
                    </Link>
                    <Link to="/dashboard" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Learning Path</p>
                        <h4 className="h6 text-p5 mb-3">Operational Excellence</h4>
                        <p className="body-3 text-p4">Move into real-time observability, governance workflows, and team-level execution.</p>
                    </Link>
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Learning Path</p>
                        <h4 className="h6 text-p5 mb-3">Enterprise Scale</h4>
                        <p className="body-3 text-p4">Explore all 30 enterprise modules and map your rollout by department and region.</p>
                    </Link>
                </div>

                {/* Newsletter / CTA */}
                <div className="p-16 lg:p-24 border-2 border-s4 rounded-[5rem] bg-g7 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="relative z-2 max-w-3xl">
                        <Mail className="size-16 text-p1 mx-auto mb-10" />
                        <h3 className="h2 mb-8 uppercase italic font-black leading-tight">Global Innovation Intel</h3>
                        <p className="body-1 text-p4 mb-16 leading-relaxed">
                            Join 50,000+ enterprise leaders and get curated AI strategy, technical depth-charges,
                            and architectural blueprints delivered to your inbox every Tuesday.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl mx-auto items-center">
                            <input
                                type="email"
                                placeholder="Enter your work email..."
                                className="w-full p-6 px-10 bg-s1 border-2 border-s3 rounded-2xl outline-none focus:border-p2 transition-all shadow-xl"
                            />
                            <Link to="/contact" className="p-6 px-12 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all whitespace-nowrap shadow-2xl w-full sm:w-fit inline-flex items-center justify-center">
                                Join Intel List
                            </Link>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10 pointer-events-none" />
                </div>

                <PageEnhancementSections
                    sectionLabel="Learning System"
                    sectionTitle="Build Team Capability Faster"
                    sectionDescription="Turn documentation into operational excellence with structured enablement."
                    priorities={[
                        { title: "Role-Based Learning", description: "Create guided tracks for engineering, operations, and leadership teams." },
                        { title: "Reusable Playbooks", description: "Standardize implementation patterns across projects and regions." },
                        { title: "Knowledge Retention", description: "Reduce onboarding friction through clear, searchable references." },
                    ]}
                    roadmap={[
                        { title: "Curate", description: "Select key guides, examples, and templates for your first phase." },
                        { title: "Enable", description: "Train core teams and launch standardized workflows." },
                        { title: "Institutionalize", description: "Continuously update best practices with real delivery feedback." },
                    ]}
                    actions={[
                        { to: "/features", title: "Start Technical Track", description: "Go deeper into platform capabilities and architecture." },
                        { to: "/dashboard", title: "Track Adoption Metrics", description: "Measure enablement progress with operational dashboards." },
                        { to: "/enterprise", title: "Map Knowledge to Modules", description: "Connect resources to your 30 enterprise modules." },
                    ]}
                />

                <PageProofSection
                    label="Enablement Results"
                    title="Knowledge That Drives Adoption"
                    description="Content and playbooks are built to accelerate onboarding and reduce delivery risk."
                    metrics={[
                        { value: "45%", label: "Faster onboarding" },
                        { value: "60%", label: "Lower support dependency" },
                        { value: "2,500+", label: "Knowledge assets indexed" },
                        { value: "89%", label: "Team readiness score" },
                    ]}
                    useCases={[
                        { title: "Role-Based Learning Journeys", description: "Guided pathways for engineering, operations, and leadership stakeholders." },
                        { title: "Delivery Knowledge Base", description: "Reusable templates and reference implementations for repeatable rollout." },
                    ]}
                    primaryAction={{ to: "/enterprise", label: "Map guides to modules" }}
                    secondaryAction={{ to: "/dashboard", label: "Track adoption" }}
                />
            </div>
        </div>
    );
};

export default ResourcesPage;
