import { Database, Cloud, Code, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const Solutions = () => {
    const industries = [
        { name: "FinTech", desc: "Revolutionize banking with AI-powered fraud detection and automated customer service.", icon: <Database className="size-10 text-p1" /> },
        { name: "HealthCare", desc: "Enhance patient care with predictive analytics and precise diagnostic tools.", icon: <UserCheck className="size-10 text-p2" /> },
        { name: "Cloud Tech", desc: "Scale your infrastructure globally with our distributed AI compute clusters.", icon: <Cloud className="size-10 text-p3" /> },
        { name: "DevOps", desc: "Automate your CI/CD pipelines and deployment cycles with intelligent automation.", icon: <Code className="size-10 text-p1" /> },
    ];

    const benefits = [
        { title: "20x Faster Deployment", desc: "Skip the complex setup and go live in hours, not months." },
        { title: "99.99% Reliability", desc: "Enterprise-grade uptime guaranteed by our global SLA." },
        { title: "Edge Computing", desc: "Process data closer to your users for ultra-low latency." },
    ];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Hero */}
                <div className="flex flex-col lg:flex-row items-center gap-16 mb-40">
                    <div className="flex-1">
                        <p className="caption text-p2">Enterprise Solutions</p>
                        <h1 className="h1 mb-8 uppercase italic font-black leading-tight">Tailored AI for <br className="max-md:hidden" /> your business</h1>
                        <p className="body-1 text-p4 mb-10">
                            Xora provides specialized solutions designed to solve the most complex
                            challenges faced by modern enterprise organizations.
                        </p>
                        <div className="flex gap-6">
                            <Link to="/contact" className="p-5 px-10 bg-p1 text-s5 rounded-2xl font-bold uppercase transition-all hover:scale-105 active:scale-95">Book a Workshop</Link>
                            <Link to="/resources" className="p-5 px-10 border-2 border-s3 rounded-2xl font-bold uppercase hover:border-p1 transition-all">Case Studies</Link>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="p-8 border-2 border-s3 rounded-[4rem] bg-g7 relative overflow-hidden">
                            <img src="/images/feature-1.png" alt="Solutions" className="w-full h-auto rounded-[3rem] relative z-2" />
                            <div className="absolute inset-0 g9 opacity-50 z-1" />
                        </div>
                    </div>
                </div>

                {/* Industry Grid */}
                <h2 className="h3 mb-20 text-center uppercase italic font-black">Built for Every Industry</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
                    {industries.map((ind, i) => (
                        <div key={i} className="p-10 border-2 border-s3 rounded-[3rem] bg-s2/20 hover:border-p1 transition-all group">
                            <div className="mb-8 p-6 bg-s1 rounded-[2rem] w-fit group-hover:bg-p1/10 transition-colors border-2 border-s4">
                                {ind.icon}
                            </div>
                            <h4 className="h5 mb-4 group-hover:text-p1 transition-colors">{ind.name}</h4>
                            <p className="body-3 text-p4">{ind.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Benefits Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 p-12 lg:p-20 border-2 border-s4 rounded-[4rem] bg-g7 relative">
                    {benefits.map((ben, i) => (
                        <div key={i} className="text-center lg:text-left">
                            <h3 className="h4 text-p1 mb-4 italic font-black uppercase">{ben.title}</h3>
                            <p className="body-2 text-p4">{ben.desc}</p>
                        </div>
                    ))}
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10 pointer-events-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Solution Scope</p>
                        <h4 className="h6 text-p5 mb-3">Browse Enterprise Pages</h4>
                        <p className="body-3 text-p4">Explore all domain modules across leadership, operations, and security functions.</p>
                    </Link>
                    <Link to="/dashboard" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Solution Scope</p>
                        <h4 className="h6 text-p5 mb-3">Live Command Center</h4>
                        <p className="body-3 text-p4">Monitor performance indicators and operational outcomes in one control plane.</p>
                    </Link>
                    <Link to="/pricing" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Solution Scope</p>
                        <h4 className="h6 text-p5 mb-3">Plan & Cost Alignment</h4>
                        <p className="body-3 text-p4">Map business requirements to the right pricing tier and implementation path.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Business Value Streams"
                    sectionTitle="Industry Solutions with Delivery Clarity"
                    sectionDescription="Move from pilots to enterprise rollout through repeatable architecture and execution patterns."
                    priorities={[
                        { title: "Use-Case Prioritization", description: "Target high-value workflows with measurable ROI and fast adoption." },
                        { title: "Cross-Team Alignment", description: "Connect technical teams and business owners through shared goals." },
                        { title: "Scalable Deployment", description: "Roll out patterns that can be reused across regions and business units." },
                    ]}
                    roadmap={[
                        { title: "Diagnose", description: "Audit processes, dependencies, and operational constraints." },
                        { title: "Design", description: "Build a blueprint with integrations, controls, and ownership model." },
                        { title: "Deliver", description: "Launch in phases with governance checkpoints and KPI tracking." },
                    ]}
                    actions={[
                        { to: "/resources", title: "Review Case Assets", description: "See reference architectures and implementation stories." },
                        { to: "/enterprise", title: "Explore Department Modules", description: "Navigate focused pages for each operating domain." },
                        { to: "/contact", title: "Plan Solution Workshop", description: "Define your rollout scope and success metrics." },
                    ]}
                />

                <PageProofSection
                    label="Solution Impact"
                    title="From Pilot to Enterprise Scale"
                    description="Industry solutions are packaged with repeatable rollout patterns and measurable value."
                    metrics={[
                        { value: "3.4x", label: "Pilot-to-production speed" },
                        { value: "41%", label: "Lower operational friction" },
                        { value: "28%", label: "Higher process quality" },
                        { value: "18%", label: "Cost reduction" },
                    ]}
                    useCases={[
                        { title: "Regulated Operations", description: "Deploy compliant automation for high-governance business functions." },
                        { title: "Global Service Delivery", description: "Standardize operations across multi-region teams and vendor networks." },
                    ]}
                    primaryAction={{ to: "/enterprise", label: "Map solution modules" }}
                    secondaryAction={{ to: "/contact", label: "Plan industry rollout" }}
                />
            </div>
        </div>
    );
};

export default Solutions;
