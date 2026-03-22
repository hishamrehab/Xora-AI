import React from 'react';
import { ShieldCheck, Lock, Eye, Terminal, FileCheck, Fingerprint, RefreshCw, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const Security = () => {
    const certifications = [
        { title: "SOC2 Type II", desc: "Third-party verified security and privacy controls.", icon: <ShieldCheck className="size-8 text-p1" /> },
        { title: "ISO 27001", desc: "International standard for information security management.", icon: <FileCheck className="size-8 text-p2" /> },
        { title: "HIPAA Compliant", desc: "Secure handling of health-related data assets.", icon: <Fingerprint className="size-8 text-p3" /> },
        { title: "GDPR Ready", desc: "Full control over user data and privacy rights.", icon: <Eye className="size-8 text-p1" /> },
    ];

    const layers = [
        { title: "Zero Trust Architecture", desc: "Never trust, always verify. Every request is authenticated and authorized.", icon: <Lock className="size-5" /> },
        { title: "Quantum-Safe Encryption", desc: "Data at rest and in transit protected by next-gen cryptographic standards.", icon: <Terminal className="size-5" /> },
        { title: "Continuous Monitoring", desc: "24/7 automated threat detection and incident response protocols.", icon: <RefreshCw className="size-5" /> },
        { title: "Isolated Environments", desc: "Physical and logical separation of client data and compute nodes.", icon: <Cpu className="size-5" /> },
    ];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Security Hero */}
                <div className="flex flex-col lg:flex-row items-center gap-20 mb-40">
                    <div className="flex-1">
                        <p className="caption text-p3 tracking-[0.3em]">Hardened Infrastructure</p>
                        <h1 className="h1 mb-10 italic uppercase font-black leading-tight">Trust is our <br /> core product</h1>
                        <p className="body-1 text-p4 mb-12">
                            At Xora, we don't just add security; we build from it. Our infrastructure
                            is designed to withstand the most sophisticated threats while ensuring
                            seamless enterprise performance.
                        </p>
                        <Link to="/resources" className="p-6 px-12 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all text-lg shadow-2xl inline-flex">
                            Security Whitepaper
                        </Link>
                    </div>
                    <div className="flex-1 relative">
                        <div className="p-10 border-2 border-s3 rounded-[4rem] bg-g7 relative overflow-hidden group">
                            <img src="/images/feature-2.png" alt="security" className="w-full h-auto rounded-[3rem] relative z-2 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-[url('/images/magictouch.svg')] bg-cover opacity-10 z-1" />
                            <div className="absolute -top-10 -right-10 size-80 bg-p1/20 blur-[150px] rounded-full" />
                            <ShieldCheck className="absolute -bottom-10 -right-10 size-40 text-p1/10 -rotate-12" />
                        </div>
                    </div>
                </div>

                {/* Certifications Grid */}
                <div className="text-center mb-32">
                    <h2 className="h3 uppercase italic font-black mb-16">Global Compliance Standards</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {certifications.map((cert, i) => (
                            <div key={i} className="p-10 border-2 border-s3 rounded-[3.5rem] bg-s2/20 backdrop-blur-sm hover:border-p1 transition-all group">
                                <div className="mb-8 p-6 bg-s1 rounded-[2rem] w-fit mx-auto border border-s4 group-hover:bg-p1/10 transition-colors">
                                    {cert.icon}
                                </div>
                                <h4 className="h5 mb-4 group-hover:text-p1 transition-colors">{cert.title}</h4>
                                <p className="small-1 text-p4 leading-relaxed">{cert.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Deep Security Layers */}
                <div className="p-12 lg:p-24 border-2 border-s4 rounded-[5rem] bg-g7 relative overflow-hidden mb-40">
                    <div className="relative z-2">
                        <div className="text-center mb-20">
                            <h3 className="h2 uppercase italic font-black mb-6">Multi-Layer Defense</h3>
                            <p className="body-2 text-p4 max-w-2xl mx-auto">
                                We employ a redundant, deep-defense strategy to ensure your enterprise data
                                remains private and secure.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {layers.map((layer, i) => (
                                <div key={i} className="flex gap-8 p-8 border border-s3/50 rounded-[2.5rem] bg-s1/50 hover:bg-s1 transition-all">
                                    <div className="p-4 bg-s2 rounded-2xl h-fit border border-s4 text-p1">
                                        {layer.icon}
                                    </div>
                                    <div>
                                        <h4 className="h6 mb-3 text-p5 uppercase italic font-black">{layer.title}</h4>
                                        <p className="body-3 text-p4 opacity-80">{layer.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-s1/30 to-transparent pointer-events-none" />
                </div>

                {/* Final Security CTA */}
                <div className="bg-gradient-to-r from-s2 to-s3 p-16 lg:p-24 rounded-[4rem] border-2 border-s3 flex flex-col items-center text-center">
                    <h3 className="h2 mb-10 max-w-3xl leading-tight">Ready to audit our <span className="text-p1">infrastructure</span>?</h3>
                    <p className="body-1 text-p4 mb-16 max-w-2xl">
                        We offer full transparency to our enterprise partners. Schedule a deep-dive security audit
                        with our lead architects today.
                    </p>
                    <Link to="/contact" className="p-7 px-16 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all text-xl shadow-2xl inline-flex">
                        Schedule Security Audit
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Trust Center</p>
                        <h4 className="h6 text-p5 mb-3">Governance Modules</h4>
                        <p className="body-3 text-p4">Discover IAM, compliance automation, and governance pages in the enterprise hub.</p>
                    </Link>
                    <Link to="/pricing" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Trust Center</p>
                        <h4 className="h6 text-p5 mb-3">Security by Plan</h4>
                        <p className="body-3 text-p4">Understand how security features map across basic, professional, and enterprise tiers.</p>
                    </Link>
                    <Link to="/dashboard" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Trust Center</p>
                        <h4 className="h6 text-p5 mb-3">Live Monitoring View</h4>
                        <p className="body-3 text-p4">Track risk signals and operational events in the real-time command dashboard.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Security Operations"
                    sectionTitle="Trust, Verification, and Response"
                    sectionDescription="A complete model for proactive governance and incident readiness."
                    priorities={[
                        { title: "Continuous Control Testing", description: "Validate policies and controls through automated checks." },
                        { title: "Response Preparedness", description: "Shorten incident resolution with predefined playbooks and ownership." },
                        { title: "Audit Transparency", description: "Provide stakeholders with traceable, evidence-driven security posture." },
                    ]}
                    roadmap={[
                        { title: "Assess", description: "Establish baseline risk profile and current control maturity." },
                        { title: "Harden", description: "Apply layered protections and monitor high-risk vectors." },
                        { title: "Prove", description: "Generate continuous audit evidence and improve response loops." },
                    ]}
                    actions={[
                        { to: "/resources", title: "Read Security Guides", description: "Access governance references and implementation assets." },
                        { to: "/enterprise", title: "Open Governance Modules", description: "Explore IAM, compliance, and risk-focused pages." },
                        { to: "/contact", title: "Schedule Security Review", description: "Run a tailored readiness assessment with experts." },
                    ]}
                />

                <PageProofSection
                    label="Risk Reduction Evidence"
                    title="Security Posture with Measurable Outcomes"
                    description="Security programs are anchored in continuous validation, observability, and governance controls."
                    metrics={[
                        { value: "0", label: "Critical incidents (90 days)" },
                        { value: "99.7%", label: "Policy compliance rate" },
                        { value: "37%", label: "Faster response time" },
                        { value: "100%", label: "Audit traceability" },
                    ]}
                    useCases={[
                        { title: "Continuous Compliance Program", description: "Automate evidence collection and reduce manual audit preparation." },
                        { title: "Threat Detection Workflow", description: "Correlate events, trigger playbooks, and track remediation outcomes." },
                    ]}
                    primaryAction={{ to: "/contact", label: "Run security assessment" }}
                    secondaryAction={{ to: "/dashboard", label: "View monitoring plane" }}
                />
            </div>
        </div>
    );
};

export default Security;
