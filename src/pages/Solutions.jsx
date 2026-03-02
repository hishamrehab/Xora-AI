import { Network, Server, Database, Cloud, Code, UserCheck, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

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
        <div className="pt-40 pb-20 bg-s1 min-h-screen">
            <div className="container">
                {/* Hero */}
                <div className="flex flex-col lg:flex-row items-center gap-16 mb-40">
                    <div className="flex-1 lg:pr-20">
                        <p className="caption text-p2">Enterprise Solutions</p>
                        <h1 className="h1 mb-8 uppercase italic font-black leading-tight">Tailored AI for <br className="max-md:hidden" /> your business</h1>
                        <p className="body-1 text-p4 mb-10">
                            Xora provides specialized solutions designed to solve the most complex
                            challenges faced by modern enterprise organizations.
                        </p>
                        <div className="flex gap-6">
                            <button className="p-5 px-10 bg-p1 text-s5 rounded-2xl font-bold uppercase transition-all hover:scale-105 active:scale-95">Book a Workshop</button>
                            <button className="p-5 px-10 border-2 border-s3 rounded-2xl font-bold uppercase hover:border-p1 transition-all">Case Studies</button>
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
            </div>
        </div>
    );
};

export default Solutions;
