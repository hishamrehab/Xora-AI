import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const ContactPage = () => {
    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Contact Hero */}
                <div className="text-center mb-32">
                    <p className="caption text-p3 tracking-[0.3em]">Support Ecosystem</p>
                    <h1 className="h1 mb-10 italic uppercase font-black bg-gradient-to-r from-p2 to-p1 bg-clip-text text-transparent leading-[0.95]">
                        Let's build the <br /> future together
                    </h1>
                    <p className="body-1 text-p4 mb-16 max-w-3xl mx-auto px-6">
                        Our global advisory team is ready to help you architect your next
                        breakthrough. Connect with us for technical deep-dives or general inquiries.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-20 mb-40">
                    {/* Contact Form */}
                    <div className="flex-[1.5] p-12 border-2 border-s3 rounded-[4rem] bg-g7 relative overflow-hidden">
                        <div className="relative z-2">
                            <h3 className="h4 mb-10 uppercase italic font-black">Send a Secure Message</h3>
                            <form className="space-y-8" onSubmit={(event) => event.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="small-compact text-p4 uppercase tracking-widest">Full Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full p-6 bg-s2/50 border-2 border-s4 rounded-2xl outline-none focus:border-p1 transition-all" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="small-compact text-p4 uppercase tracking-widest">Work Email</label>
                                        <input type="email" placeholder="john@enterprise.com" className="w-full p-6 bg-s2/50 border-2 border-s4 rounded-2xl outline-none focus:border-p1 transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="small-compact text-p4 uppercase tracking-widest">Subject</label>
                                    <select className="w-full p-6 bg-s2/50 border-2 border-s4 rounded-2xl outline-none focus:border-p1 transition-all appearance-none cursor-pointer">
                                        <option>Enterprise Query</option>
                                        <option>Technical Advisory</option>
                                        <option>Partnership Proposal</option>
                                        <option>Security Audit</option>
                                    </select>
                                </div>
                                <div className="space-y-4">
                                    <label className="small-compact text-p4 uppercase tracking-widest">Details</label>
                                    <textarea rows="6" placeholder="How can we help you scale?" className="w-full p-6 bg-s2/50 border-2 border-s4 rounded-2xl outline-none focus:border-p1 transition-all resize-none" />
                                </div>
                                <Link to="/dashboard" className="w-full p-6 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-4 text-xl shadow-2xl shadow-p1/20">
                                    <Send size={24} /> Dispatch Message
                                </Link>
                            </form>
                        </div>
                        <div className="absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-5 pointer-events-none" />
                    </div>

                    {/* Contact Info */}
                    <div className="flex-1 space-y-12">
                        <div className="p-10 border-2 border-s3 rounded-[3rem] bg-s2/20 backdrop-blur-md">
                            <div className="p-5 bg-p1/10 border border-p1/30 rounded-2xl w-fit mb-8 text-p1">
                                <MessageSquare size={32} />
                            </div>
                            <h4 className="h5 mb-4 italic uppercase font-black">Live Advisory</h4>
                            <p className="body-3 text-p4 mb-8">Connect with our strategic architects for immediate technical guidance.</p>
                            <div className="space-y-4">
                                <a href="mailto:advisory@xora.ai" className="flex items-center gap-4 text-p5 group cursor-pointer">
                                    <Mail className="text-p1 group-hover:scale-110 transition-transform" />
                                    <span className="base-bold">advisory@xora.ai</span>
                                </a>
                                <a href="tel:+18889672401" className="flex items-center gap-4 text-p5 group cursor-pointer">
                                    <Phone className="text-p2 group-hover:scale-110 transition-transform" />
                                    <span className="base-bold">+1 (888) XORA-AI-01</span>
                                </a>
                            </div>
                        </div>

                        <div className="p-10 border-2 border-s3 rounded-[3rem] bg-s2/20 backdrop-blur-md">
                            <div className="p-5 bg-p2/10 border border-p2/30 rounded-2xl w-fit mb-8 text-p2">
                                <MapPin size={32} />
                            </div>
                            <h4 className="h5 mb-4 italic uppercase font-black">Global Hub</h4>
                            <p className="body-3 text-p4 mb-8">Our core operational center is located in the heart of the tech ecosystem.</p>
                            <p className="base-bold text-p5">
                                101 Innovation Plaza<br />
                                San Francisco, CA 94103<br />
                                United States
                            </p>
                        </div>

                        <div className="p-10 border-b-4 border-p1 rounded-[3rem] bg-g7 flex items-center gap-6">
                            <ShieldCheck size={40} className="text-p1" />
                            <div>
                                <h5 className="base-bold text-p5 uppercase">Hardened Encryption</h5>
                                <p className="small-1 text-p4">All communications are AES-256 encrypted.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Engagement Options</p>
                        <h4 className="h6 text-p5 mb-3">Enterprise Discovery</h4>
                        <p className="body-3 text-p4">Walk through all 30 enterprise modules and align capabilities to your org goals.</p>
                    </Link>
                    <Link to="/pricing" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Engagement Options</p>
                        <h4 className="h6 text-p5 mb-3">Commercial Planning</h4>
                        <p className="body-3 text-p4">Explore plans, budgeting models, and deployment timelines before kickoff.</p>
                    </Link>
                    <Link to="/resources" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Engagement Options</p>
                        <h4 className="h6 text-p5 mb-3">Technical Readiness</h4>
                        <p className="body-3 text-p4">Prepare your team with implementation guides and architecture references.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Engagement Program"
                    sectionTitle="From Intro Call to Rollout Plan"
                    sectionDescription="A structured engagement path to move quickly from discovery to implementation."
                    priorities={[
                        { title: "Business Alignment", description: "Define strategic outcomes and success metrics with stakeholders." },
                        { title: "Technical Discovery", description: "Map integration scope, constraints, and architecture readiness." },
                        { title: "Delivery Ownership", description: "Set governance model, milestones, and communication cadence." },
                    ]}
                    roadmap={[
                        { title: "Discover", description: "Clarify goals, current tooling, and team operating model." },
                        { title: "Design", description: "Draft an implementation blueprint with timeline and dependencies." },
                        { title: "Launch", description: "Start phased delivery with measurable checkpoints and support." },
                    ]}
                    actions={[
                        { to: "/enterprise", title: "Review All Modules", description: "Select departments and domains for phase-one rollout." },
                        { to: "/pricing", title: "Prepare Commercial Scope", description: "Align budget model to delivery and adoption targets." },
                        { to: "/dashboard", title: "Preview Live Operations", description: "See how outcomes are monitored post-launch." },
                    ]}
                />

                <PageProofSection
                    label="Engagement Performance"
                    title="Consulting-to-Delivery Conversion"
                    description="Structured engagement accelerates planning quality and execution confidence."
                    metrics={[
                        { value: "72 hrs", label: "Average response window" },
                        { value: "93%", label: "Discovery completion rate" },
                        { value: "4.6/5", label: "Partner satisfaction" },
                        { value: "2.8x", label: "Faster kickoff readiness" },
                    ]}
                    useCases={[
                        { title: "Executive Discovery Session", description: "Align stakeholders on priorities, risk, and expected business outcomes." },
                        { title: "Technical Readiness Workshop", description: "Assess integrations, architecture fit, and deployment prerequisites." },
                    ]}
                    primaryAction={{ to: "/enterprise", label: "Define rollout scope" }}
                    secondaryAction={{ to: "/pricing", label: "Align commercial model" }}
                />
            </div>
        </div>
    );
};

export default ContactPage;
