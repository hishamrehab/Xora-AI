import React from 'react';
import { LayoutGrid, Zap, ShieldCheck, Globe, Cpu, Link2, Lock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const FeaturesPage = () => {
    const features = [
        { title: "Enterprise Scalability", desc: "Built to handle millions of requests with zero downtime and sub-millisecond latency.", icon: <Globe className="size-6 text-p1" /> },
        { title: "Advanced Security", desc: "Military-grade encryption and SOC2 Type II compliance for all your sensitive data.", icon: <ShieldCheck className="size-6 text-p1" /> },
        { title: "Real-time Analytics", desc: "Gain deep, actionable insights into your business performance with live dashboarding.", icon: <Zap className="size-6 text-p1" /> },
        { title: "Seamless Integration", desc: "Native connectors for 200+ enterprise applications including Salesforce and AWS.", icon: <LayoutGrid className="size-6 text-p1" /> },
        { title: "Global CDN", desc: "Edge computing power distributed across 85 global data centers for maximum speed.", icon: <Cpu className="size-6 text-p1" /> },
        { title: "Custom API", desc: "Fully documented RESTful and GraphQL APIs for bespoke enterprise development.", icon: <Link2 className="size-6 text-p1" /> },
    ];

    const steps = [
        { id: "01", title: "Connect Infrastructure", desc: "Securely link your existing cloud and on-premise infrastructure to Xora's intelligent engine." },
        { id: "02", title: "Deploy AI Agents", desc: "Instantiate custom trained models tailored to your specific operational logic and datasets." },
        { id: "03", title: "Global Orchestration", desc: "Scale your automated workflows across continents with centralized control and monitoring." },
    ];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Hero Section */}
                <div className="text-center mb-32">
                    <p className="caption text-p1 tracking-[0.3em]">Unmatched Performance</p>
                    <h1 className="h1 mb-10 bg-gradient-to-r from-p1 to-p2 bg-clip-text text-transparent italic uppercase font-black leading-[0.95]">
                        Enterprise-grade <br className="max-md:hidden" /> core infrastructure
                    </h1>
                    <p className="body-1 text-p4 max-w-4xl mx-auto mb-16 px-10">
                        Xora provides the bedrock for global enterprise operations, combining the power
                        of predictive AI with industry-leading reliability and security protocols.
                    </p>
                    <div className="flex justify-center gap-10">
                        <div className="flex flex-col items-center">
                            <span className="h3 text-p1 font-inter">99.99%</span>
                            <span className="small-2 uppercase tracking-widest text-p4">Uptime SLA</span>
                        </div>
                        <div className="w-[2px] h-12 bg-s3" />
                        <div className="flex flex-col items-center">
                            <span className="h3 text-p1 font-inter">&lt;2ms</span>
                            <span className="small-2 uppercase tracking-widest text-p4">Avg Latency</span>
                        </div>
                        <div className="w-[2px] h-12 bg-s3" />
                        <div className="flex flex-col items-center">
                            <span className="h3 text-p1 font-inter">200+</span>
                            <span className="small-2 uppercase tracking-widest text-p4">Integrations</span>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-40">
                    {features.map((f, i) => (
                        <div key={i} className="p-10 border-2 border-s3 rounded-[3rem] hover:border-p1 transition-all group bg-g7 relative overflow-hidden">
                            <div className="relative z-2">
                                <div className="mb-8 p-5 bg-s1 rounded-2xl w-fit group-hover:bg-p1/10 transition-colors border border-s4/50">
                                    {f.icon}
                                </div>
                                <h3 className="h5 mb-4 text-p5 uppercase italic font-black tracking-tight">{f.title}</h3>
                                <p className="body-3 text-p4 leading-relaxed">{f.desc}</p>
                            </div>
                            <div className="absolute top-0 right-0 w-1/2 h-full g9 opacity-30 z-1" />
                        </div>
                    ))}
                </div>

                {/* Dynamic Workflow */}
                <div className="mb-40 p-12 lg:p-24 border-2 border-s4 rounded-[5rem] bg-s2/20 backdrop-blur-xl relative overflow-hidden">
                    <div className="flex flex-col lg:flex-row gap-20 items-center relative z-2">
                        <div className="flex-1">
                            <p className="caption text-p3">Strategic Implementation</p>
                            <h2 className="h2 mb-10 italic uppercase font-black leading-tight">Speed to value</h2>
                            <div className="space-y-16">
                                {steps.map((s, i) => (
                                    <div key={i} className="flex gap-8 items-start group">
                                        <span className="h2 text-p1/20 font-inter font-black group-hover:text-p1 transition-colors leading-none">{s.id}</span>
                                        <div>
                                            <h4 className="h5 mb-4 group-hover:text-p1 transition-colors">{s.title}</h4>
                                            <p className="body-3 text-p4 max-w-md">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex-[1.2] relative">
                            <div className="relative z-2 border-2 border-s3 p-4 rounded-[4rem] bg-s1 shadow-2xl overflow-hidden">
                                <img src="/images/feature-1.png" alt="workflow" className="rounded-[3rem] w-full" />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-s1 to-transparent" />
                            </div>
                            <div className="absolute -top-20 -right-20 size-80 bg-p1/30 blur-[150px] rounded-full -z-1 animate-pulse" />
                            <div className="absolute -bottom-20 -left-20 size-80 bg-p2/20 blur-[150px] rounded-full -z-1" />
                        </div>
                    </div>
                </div>

                {/* Global Integrations */}
                <div className="text-center mb-40">
                    <h3 className="h3 mb-20 italic uppercase font-black">Enterprise Powerhouses Trust Us</h3>
                    <div className="flex flex-wrap justify-center items-center gap-16 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        <img src="/images/logos/afterpay.svg" alt="Afterpay" className="h-10" />
                        <img src="/images/logos/amplitude.svg" alt="Amplitude" className="h-10" />
                        <img src="/images/logos/sonos.svg" alt="Sonos" className="h-10" />
                        <img src="/images/logos/maze.svg" alt="Maze" className="h-10" />
                        <img src="/images/logos/drips.svg" alt="Drips" className="h-10" />
                    </div>
                </div>

                {/* Security Summary Section */}
                <div className="p-12 lg:p-20 border-2 border-s4 rounded-[4rem] bg-g7 relative overflow-hidden mb-32">
                    <div className="relative z-2 text-center">
                        <ShieldCheck className="size-16 text-p1 mx-auto mb-8" />
                        <h2 className="h3 mb-6 font-inter font-black uppercase tracking-tighter">Hardened Security</h2>
                        <p className="body-1 text-p4 max-w-2xl mx-auto mb-12">
                            Every shard of data processed by Xora is protected by multiple layers of redundancy
                            and state-of-the-art encryption standards.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                            <div className="p-6 bg-s1/50 rounded-2xl border border-s4">
                                <Lock className="text-p1 mb-4" />
                                <h5 className="base-bold mb-2">SOC2 Compliance</h5>
                                <p className="small-1 text-p4">We adhere to the highest industry standards for data management.</p>
                            </div>
                            <div className="p-6 bg-s1/50 rounded-2xl border border-s4">
                                <Cpu className="text-p2 mb-4" />
                                <h5 className="base-bold mb-2">Isolated Compute</h5>
                                <p className="small-1 text-p4">Dedicated hardware instances for your most sensitive workloads.</p>
                            </div>
                            <div className="p-6 bg-s1/50 rounded-2xl border border-s4">
                                <Link2 className="text-p3 mb-4" />
                                <h5 className="base-bold mb-2">IAM Controls</h5>
                                <p className="small-1 text-p4">Granular identity and access management for complete audit trails.</p>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-1/2 h-full g9 opacity-50 pointer-events-none" />
                </div>

                {/* CTA */}
                <div className="p-20 border-2 border-p1 rounded-[4rem] bg-g7 text-center relative overflow-hidden">
                    <div className="relative z-2">
                        <h2 className="h2 mb-8 italic uppercase font-black leading-tight">Ready to lead?</h2>
                        <p className="body-1 text-p4 max-w-2xl mx-auto mb-12 text-balance leading-relaxed">
                            Accelerate your digital transformation with the world's most advanced enterprise AI platform.
                        </p>
                        <Link to="/enterprise" className="p-6 px-16 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all text-xl inline-flex">
                            Launch Xora Enterprise
                        </Link>
                    </div>
                    <div className="absolute inset-0 bg-[url('/images/magictouch.svg')] bg-cover opacity-10 pointer-events-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link to="/pricing" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Go Deeper</p>
                        <h4 className="h6 text-p5 mb-3">Compare Plans</h4>
                        <p className="body-3 text-p4">Review detailed feature-by-feature comparison and decide your rollout tier.</p>
                    </Link>
                    <Link to="/security" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Go Deeper</p>
                        <h4 className="h6 text-p5 mb-3">Security Architecture</h4>
                        <p className="body-3 text-p4">Inspect controls, governance layers, and compliance posture for enterprise trust.</p>
                    </Link>
                    <Link to="/contact" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Go Deeper</p>
                        <h4 className="h6 text-p5 mb-3">Talk to Solutions Team</h4>
                        <p className="body-3 text-p4">Get implementation guidance and a tailored architecture plan for your org.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Capability Architecture"
                    sectionTitle="Feature Depth Beyond the Surface"
                    sectionDescription="Each capability is designed for enterprise reliability, performance, and adoption at scale."
                    priorities={[
                        { title: "Platform Reliability", description: "Deliver resilient services with low latency and predictable operations." },
                        { title: "Composable Integrations", description: "Connect systems quickly with reusable APIs and secure connectors." },
                        { title: "Operational Visibility", description: "Enable teams with rich telemetry and decision-ready metrics." },
                    ]}
                    roadmap={[
                        { title: "Discover", description: "Prioritize high-impact capabilities by business objective and team needs." },
                        { title: "Implement", description: "Roll out core features with security baselines and workflow templates." },
                        { title: "Optimize", description: "Iterate through usage analytics, automation, and governance controls." },
                    ]}
                    actions={[
                        { to: "/pricing", title: "Match Features to Plans", description: "Choose the right tier for your rollout requirements." },
                        { to: "/dashboard", title: "View Live Operations", description: "Track feature outcomes and workload health in real time." },
                        { to: "/contact", title: "Request Feature Workshop", description: "Build a tailored adoption roadmap with experts." },
                    ]}
                />

                <PageProofSection
                    label="Capability Outcomes"
                    title="Feature Investment That Delivers"
                    description="Core capabilities are designed to drive adoption, reliability, and execution speed."
                    metrics={[
                        { value: "99.99%", label: "Measured service uptime" },
                        { value: "<2ms", label: "Median response latency" },
                        { value: "200+", label: "Available integrations" },
                        { value: "48%", label: "Faster implementation" },
                    ]}
                    useCases={[
                        { title: "Workflow Acceleration", description: "Automate repetitive work while preserving review controls and traceability." },
                        { title: "Integration Modernization", description: "Unify legacy and modern systems through secure composable connectors." },
                    ]}
                    primaryAction={{ to: "/pricing", label: "Choose feature plan" }}
                    secondaryAction={{ to: "/dashboard", label: "See live results" }}
                />
            </div>
        </div>
    );
};

export default FeaturesPage;
