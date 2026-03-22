import React, { useState } from 'react';
import Pricing from '../sections/Pricing';
import { Check, Info, Minus, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const PricingPage = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const comparison = [
        { feature: "AI Model Training", basic: "100 hrs/mo", pro: "1000 hrs/mo", enterprise: "Unlimited" },
        { feature: "Data Encryption", basic: "AES-128", pro: "AES-256", enterprise: "Quantum-Resistant" },
        { feature: "Private Nodes", basic: <Minus className="text-s3 mx-auto" />, pro: <Minus className="text-s3 mx-auto" />, enterprise: <Check className="text-p1 mx-auto" /> },
        { feature: "Live Monitoring", basic: <Check className="text-p1 mx-auto" />, pro: <Check className="text-p1 mx-auto" />, enterprise: <Check className="text-p1 mx-auto" /> },
        { feature: "Dedicated Support Account Manager", basic: <Minus className="text-s3 mx-auto" />, pro: <Minus className="text-s3 mx-auto" />, enterprise: <Check className="text-p1 mx-auto" /> },
        { feature: "Custom Compliance Export", basic: <Minus className="text-s3 mx-auto" />, pro: <Check className="text-p1 mx-auto" />, enterprise: <Check className="text-p1 mx-auto" /> },
        { feature: "SLA Guarantee", basic: "Standard", pro: "Premium", enterprise: "Elite" },
    ];

    const faqs = [
        { q: "How are enterprise costs calculated?", a: "Enterprise pricing is based on a combination of compute resources, data storage needs, and support requirements. We work with you to build a custom quote." },
        { q: "Can I switch plans mid-cycle?", a: "Yes, you can upgrade at any time. Downgrades take effect the following billing month." },
        { q: "Do you offer education or non-profit discounts?", a: "Absolutely! Contact our sales team with your proof of status to receive our community pricing guide." },
    ];

    return (
        <div className="pt-20 bg-s1 min-h-screen">
            <Pricing />

            <div className="container pb-40">
                <div className="mt-40 text-center mb-24">
                    <p className="caption text-p2 tracking-[0.3em]">Scalability Breakdown</p>
                    <h2 className="h2 uppercase italic font-black leading-tight">Advanced Feature <br /> Comparison</h2>
                    <p className="body-2 text-p4 max-w-2xl mx-auto mt-6">
                        Explore the technical granularities of each tier to find the perfect fit for your growth.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-[3rem] border-2 border-s3 bg-g7 p-8 lg:p-12 mb-40">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b-2 border-s4 pb-12">
                                <th className="py-12 px-8 h5 text-p5 uppercase italic font-black">Architecture</th>
                                <th className="py-12 px-8 h6 text-p1 text-center font-inter uppercase italic tracking-widest bg-s1/30 rounded-t-[2rem]">Basic</th>
                                <th className="py-12 px-8 h6 text-p2 text-center font-inter uppercase italic tracking-widest bg-s1/50 rounded-t-[2rem]">Professional</th>
                                <th className="py-12 px-8 h6 text-p3 text-center font-inter uppercase italic tracking-widest bg-s1/70 rounded-t-[2rem]">Enterprise</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparison.map((row, i) => (
                                <tr key={i} className="border-b border-s3/50 hover:bg-s2/20 transition-colors group">
                                    <td className="py-8 px-8 body-3 text-p5 font-bold flex items-center gap-3">
                                        {row.feature} <Info className="size-4 text-p4 cursor-help group-hover:text-p1 transition-colors" />
                                    </td>
                                    <td className="py-8 px-8 text-center body-3 text-p4 font-medium">{row.basic}</td>
                                    <td className="py-8 px-8 text-center body-3 text-p4 font-medium">{row.pro}</td>
                                    <td className="py-8 px-8 text-center body-3 text-p4 font-medium">{row.enterprise}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* FAQ Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-40 px-12 lg:px-20">
                    <div>
                        <p className="caption text-p1">Billing Intelligence</p>
                        <h3 className="h3 uppercase italic font-black">Common Questions</h3>
                        <p className="body-3 text-p4 mt-8 max-w-md">
                            Everything you need to know about our billing cycles, enterprise contracts, and data ownership.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border-2 border-s3 rounded-[2rem] bg-s2/20 overflow-hidden transition-all">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full p-8 flex justify-between items-center text-left"
                                >
                                    <h5 className="base-bold text-p5">{faq.q}</h5>
                                    <ChevronDown className={clsx("text-p1 transition-transform", openFaq === i && "rotate-180")} />
                                </button>
                                <div className={clsx("p-8 pt-0 body-3 text-p4 transition-all overflow-hidden", openFaq === i ? "max-h-40" : "max-h-0")}>
                                    {faq.a}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Large CTA */}
                <div className="p-16 lg:p-24 border-2 border-p1 rounded-[5rem] bg-g7 flex flex-col items-center text-center relative overflow-hidden group">
                    <div className="relative z-2">
                        <h3 className="h2 mb-8 uppercase italic font-black leading-tight">Ready for the Enterprise Edge?</h3>
                        <p className="body-1 text-p4 max-w-3xl mx-auto mb-16 leading-relaxed">
                            Unlock the full potential of Xora AI with a dedicated partnership. Advanced security,
                            private computational nodes, and 24/7 technical advisory.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-8 justify-center">
                            <Link to="/contact" className="p-6 px-16 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all text-xl inline-flex">
                                Contact Sales Team
                            </Link>
                            <Link to="/features" className="p-6 px-16 border-2 border-p1 text-p1 rounded-2xl font-bold uppercase tracking-widest hover:bg-p1 hover:text-s5 transition-all text-xl inline-flex">
                                Schedule Demo
                            </Link>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-[url('/images/magictouch.svg')] bg-cover opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link to="/security" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Procurement Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Security Validation</h4>
                        <p className="body-3 text-p4">Review trust controls and compliance posture before procurement decisions.</p>
                    </Link>
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Procurement Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Module Coverage</h4>
                        <p className="body-3 text-p4">See full functional coverage across 30 enterprise-ready product modules.</p>
                    </Link>
                    <Link to="/resources" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Procurement Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Implementation Guides</h4>
                        <p className="body-3 text-p4">Access rollout references and architecture examples for faster onboarding.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Commercial Strategy"
                    sectionTitle="Plan Economics and Long-Term Fit"
                    sectionDescription="Align investment, governance, and expected outcomes before launch."
                    priorities={[
                        { title: "Cost Predictability", description: "Define a pricing path that supports growth without budget surprises." },
                        { title: "Feature Sufficiency", description: "Ensure plan capabilities match technical and compliance needs." },
                        { title: "Procurement Readiness", description: "Prepare stakeholders with security, ROI, and rollout documentation." },
                    ]}
                    roadmap={[
                        { title: "Estimate", description: "Model usage, users, and integrations to build initial commercial scope." },
                        { title: "Validate", description: "Confirm assumptions with pilot metrics and technical review." },
                        { title: "Commit", description: "Finalize plan selection with phased expansion targets." },
                    ]}
                    actions={[
                        { to: "/security", title: "Validate Security Scope", description: "Review controls required for enterprise procurement." },
                        { to: "/features", title: "Inspect Capability Coverage", description: "Cross-check roadmap needs against plan features." },
                        { to: "/contact", title: "Talk to Commercial Team", description: "Build a custom proposal with implementation support." },
                    ]}
                />

                <PageProofSection
                    label="Commercial Confidence"
                    title="Pricing That Scales With Value"
                    description="Commercial plans are structured around adoption stages and operational maturity."
                    metrics={[
                        { value: "22%", label: "Average cost optimization" },
                        { value: "4 weeks", label: "Typical onboarding window" },
                        { value: "96%", label: "Renewal confidence score" },
                        { value: "3x", label: "Expansion readiness" },
                    ]}
                    useCases={[
                        { title: "Procurement Fast Track", description: "Reduce decision cycles using clear security, feature, and ROI alignment." },
                        { title: "Growth-Aligned Contracts", description: "Phase investment with capability milestones and adoption benchmarks." },
                    ]}
                    primaryAction={{ to: "/contact", label: "Request proposal" }}
                    secondaryAction={{ to: "/security", label: "Review controls" }}
                />
            </div>
        </div>
    );
};

export default PricingPage;
