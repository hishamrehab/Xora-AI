import React from 'react';
import { Globe, Users, Target, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const AboutPage = () => {
    const values = [
        { title: "Radical Transparency", desc: "We believe in being open about our processes, successes, and failures to build genuine trust.", icon: <Globe className="size-8 text-p1" /> },
        { title: "Empowerment", desc: "Equipping our clients and team members with the tools they need to lead their respective fields.", icon: <Users className="size-8 text-p2" /> },
        { title: "Precision", desc: "Delivering sub-millisecond excellence in every shard of data we process for global enterprises.", icon: <Target className="size-8 text-p3" /> },
    ];

    const milestones = [
        { year: "2021", event: "Founded in San Francisco with a vision to democratize enterprise-grade AI." },
        { year: "2023", event: "Reached Series B funding and scaled to 85 global data center clusters." },
        { year: "2025", event: "Awarded 'Best Enterprise AI Platform' by Global Tech Review." },
    ];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* About Hero */}
                <div className="text-center mb-32">
                    <p className="caption text-p2 tracking-[0.3em]">Our Identity</p>
                    <h1 className="h1 mb-10 italic uppercase font-black bg-gradient-to-r from-p1 to-p3 bg-clip-text text-transparent leading-[0.95]">
                        Architecting the <br /> Future of Work
                    </h1>
                    <p className="body-1 text-p4 mb-16 max-w-3xl mx-auto px-6">
                        Xora AI was founded on the principle that high-fidelity computational intelligence
                        should be accessible to every enterprise, regardless of its legacy constraints.
                    </p>
                </div>

                {/* Mission Section */}
                <div className="flex flex-col lg:flex-row gap-20 items-center mb-40">
                    <div className="flex-1 relative order-2 lg:order-1">
                        <div className="p-8 border-2 border-s3 rounded-[4rem] bg-g7 relative overflow-hidden group">
                            <img src="/images/feature-1.png" alt="Mission" className="w-full h-auto rounded-[3rem] relative z-2 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10 z-1" />
                        </div>
                    </div>
                    <div className="flex-1 order-1 lg:order-2">
                        <h2 className="h3 mb-8 uppercase italic font-black">Our Mission</h2>
                        <p className="body-2 text-p4 mb-10 leading-relaxed">
                            To build the most secure, scalable, and intuitive AI ecosystem that empowers
                            organizations to accelerate their digital transformation without compromising
                            on data integrity or operational reliability.
                        </p>
                        <div className="space-y-6">
                            {[
                                "Global Accessibility",
                                "Ethical AI Frameworks",
                                "SLA-Backed Performance"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-p5 font-bold uppercase tracking-widest text-sm">
                                    <div className="size-2 rounded-full bg-p1" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="text-center mb-16">
                    <h3 className="h3 uppercase italic font-black">Core Foundations</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
                    {values.map((v, i) => (
                        <div key={i} className="p-12 border-2 border-s3 rounded-[3.5rem] bg-s2/20 backdrop-blur-sm hover:border-p2 transition-all text-center">
                            <div className="p-6 bg-s1 rounded-2xl w-fit mx-auto mb-8 border border-s4">
                                {v.icon}
                            </div>
                            <h4 className="h5 mb-4">{v.title}</h4>
                            <p className="small-1 text-p4 leading-relaxed">{v.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Milestones / History */}
                <div className="p-16 lg:p-24 border-2 border-s4 rounded-[5rem] bg-g7 relative overflow-hidden mb-40 text-center">
                    <div className="relative z-2">
                        <h3 className="h2 italic uppercase font-black mb-20">The Journey</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
                            {/* Timeline Line */}
                            <div className="absolute top-1/2 left-0 w-full h-1 bg-s4/30 -translate-y-1/2 hidden md:block" />

                            {milestones.map((m, i) => (
                                <div key={i} className="relative z-10 flex flex-col items-center">
                                    <div className="size-16 rounded-full bg-s1 border-4 border-p1 flex items-center justify-center h5 italic mb-8 shadow-[0_0_20px_rgba(46,242,255,0.3)]">
                                        {m.year}
                                    </div>
                                    <p className="body-3 text-p4 px-4">{m.event}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-[url('/images/magictouch.svg')] bg-cover opacity-10 pointer-events-none" />
                </div>

                {/* Global Presence Section */}
                <div className="flex flex-col lg:flex-row gap-20 items-center mb-40">
                    <div className="flex-1">
                        <h2 className="h3 mb-8 uppercase italic font-black">A World-Class Team</h2>
                        <p className="body-2 text-p4 mb-10 leading-relaxed">
                            Behind Xora's code is a diverse collective of engineers, designers,
                            and strategists located across 12 countries. We are united by our
                            obsession with performance and our commitment to architectural excellence.
                        </p>
                        <Link to="/contact" className="p-6 px-12 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-all inline-flex items-center gap-3">
                            <Briefcase size={20} /> Join Our Collective
                        </Link>
                    </div>
                    <div className="flex-1 p-10 border-2 border-s3 rounded-[4rem] bg-s2/20 relative">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-8 bg-s1 rounded-3xl border border-s4 text-center">
                                <span className="h3 text-p1 font-inter">250+</span>
                                <p className="small-2 uppercase tracking-widest text-p4 mt-2">Specialists</p>
                            </div>
                            <div className="p-8 bg-s1 rounded-3xl border border-s4 text-center">
                                <span className="h3 text-p2 font-inter">12</span>
                                <p className="small-2 uppercase tracking-widest text-p4 mt-2">Countries</p>
                            </div>
                            <div className="p-8 bg-s1 rounded-3xl border border-s4 text-center">
                                <span className="h3 text-p3 font-inter">85</span>
                                <p className="small-2 uppercase tracking-widest text-p4 mt-2">Instances</p>
                            </div>
                            <div className="p-8 bg-s1 rounded-3xl border border-s4 text-center">
                                <span className="h3 text-p1 font-inter">24/7</span>
                                <p className="small-2 uppercase tracking-widest text-p4 mt-2">Support</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Link to="/solutions" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Company Profile</p>
                        <h4 className="h6 text-p5 mb-3">Industry Solutions</h4>
                        <p className="body-3 text-p4">See how our mission translates into specialized offerings across critical sectors.</p>
                    </Link>
                    <Link to="/resources" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Company Profile</p>
                        <h4 className="h6 text-p5 mb-3">Knowledge Center</h4>
                        <p className="body-3 text-p4">Explore architecture guides, case studies, and playbooks used by our customers.</p>
                    </Link>
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Company Profile</p>
                        <h4 className="h6 text-p5 mb-3">Enterprise Modules</h4>
                        <p className="body-3 text-p4">Navigate 30 functional modules that represent real product depth and maturity.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Organizational Narrative"
                    sectionTitle="How We Build Trust at Scale"
                    sectionDescription="A clear execution framework that connects values, operating model, and measurable outcomes."
                    priorities={[
                        { title: "Culture Enablement", description: "Align teams on shared operating principles and delivery standards." },
                        { title: "Execution Discipline", description: "Convert strategy into quarterly initiatives with explicit accountability." },
                        { title: "Customer-Centricity", description: "Continuously improve outcomes through feedback and measurable adoption." },
                    ]}
                    roadmap={[
                        { title: "Baseline", description: "Assess current operating maturity and identify organizational gaps." },
                        { title: "Enable", description: "Deploy playbooks, governance rituals, and leadership dashboards." },
                        { title: "Scale", description: "Institutionalize cross-functional execution in every region and team." },
                    ]}
                    actions={[
                        { to: "/solutions", title: "Explore Solution Domains", description: "See where this operating model creates business value." },
                        { to: "/enterprise", title: "Open Enterprise Modules", description: "Map leadership priorities to dedicated product modules." },
                        { to: "/contact", title: "Book Executive Briefing", description: "Review goals and rollout strategy with the advisory team." },
                    ]}
                />

                <PageProofSection
                    label="Culture Outcomes"
                    title="People, Process, and Performance"
                    description="A strong organizational model creates consistency in delivery and decision quality."
                    metrics={[
                        { value: "32%", label: "Faster cross-team delivery" },
                        { value: "27%", label: "Higher planning accuracy" },
                        { value: "2.1x", label: "Leadership visibility" },
                        { value: "95%", label: "Program adoption rate" },
                    ]}
                    useCases={[
                        { title: "Executive Alignment Program", description: "Shared operating cadence across product, security, and operations leaders." },
                        { title: "Regional Expansion Blueprint", description: "Consistent launch framework reused across business units and geographies." },
                    ]}
                    primaryAction={{ to: "/contact", label: "Discuss team enablement" }}
                    secondaryAction={{ to: "/resources", label: "Open leadership guides" }}
                />
            </div>
        </div>
    );
};

export default AboutPage;
