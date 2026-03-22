import React from 'react';
import { Users, PlusCircle, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, Bell, Mail } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import PageEnhancementSections from '../components/PageEnhancementSections';
import PageProofSection from '../components/PageProofSection';

const Dashboard = () => {
    const stats = [
        { label: "Total Revenue", value: "$425,800", change: "+12.5%", trend: "up", icon: <Activity className="size-5 text-p1" /> },
        { label: "Active Users", value: "12,402", change: "+5.2%", trend: "up", icon: <Users className="size-5 text-p2" /> },
        { label: "API Calls", value: "4.2M", change: "-2.1%", trend: "down", icon: <PlusCircle className="size-5 text-p3" /> },
    ];

    const recentActivity = [
        { user: "Sarah Jenkins", action: "Deployed AI Model v2.4", time: "2m ago", status: "Completed" },
        { user: "Michael Chen", action: "Updated API Gateway", time: "15m ago", status: "In Progress" },
        { user: "System Bot", action: "Auto-backup Successful", time: "1h ago", status: "Completed" },
        { user: "Alex Rivera", action: "Unauthorized Access Blocked", time: "3h ago", status: "Warning" },
    ];

    const chartValues = [45, 72, 38, 91, 56, 88, 62, 75, 50, 95, 68, 82];
    const chartLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen relative">
            <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
            <div className="container relative z-2">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                    <div>
                        <p className="caption text-p2">Command Center</p>
                        <h1 className="h2 text-p5 uppercase italic font-black mb-2">Workspace Overview</h1>
                        <p className="body-3 text-p4 tracking-widest">REAL-TIME PERFORMANCE MONITORING</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex gap-4 p-2 bg-s2 border border-s3 rounded-2xl">
                            <Link to="/security" className="p-3 hover:bg-s3 rounded-xl text-p4 hover:text-p1 transition-all"><Bell size={20} /></Link>
                            <Link to="/contact" className="p-3 hover:bg-s3 rounded-xl text-p4 hover:text-p2 transition-all"><Mail size={20} /></Link>
                        </div>
                        <Link to="/enterprise" className="p-5 px-8 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                            <PlusCircle size={20} /> Create New Instance
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    <div className="border-2 border-s3 rounded-[2rem] p-6 bg-g7">
                        <p className="small-2 text-p3 mb-2 uppercase tracking-[0.2em]">System Health</p>
                        <h3 className="h6 text-p5 mb-2">99.99% platform uptime</h3>
                        <p className="body-3 text-p4">All clusters are healthy and operating within target response thresholds.</p>
                    </div>
                    <div className="border-2 border-s3 rounded-[2rem] p-6 bg-g7">
                        <p className="small-2 text-p3 mb-2 uppercase tracking-[0.2em]">Security Posture</p>
                        <h3 className="h6 text-p5 mb-2">No critical incidents</h3>
                        <p className="body-3 text-p4">Monitoring, access controls, and policy checks are fully synchronized.</p>
                    </div>
                    <div className="border-2 border-s3 rounded-[2rem] p-6 bg-g7">
                        <p className="small-2 text-p3 mb-2 uppercase tracking-[0.2em]">Cost Efficiency</p>
                        <h3 className="h6 text-p5 mb-2">-8.2% compute spend</h3>
                        <p className="body-3 text-p4">Resource optimization reduced idle capacity without impacting throughput.</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {stats.map((s, i) => (
                        <div key={i} className="p-10 border-2 border-s3 rounded-[3rem] bg-g7 relative group hover:border-p1 hover:-translate-y-1 transition-all duration-500">
                            <div className="relative z-2">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="p-4 bg-s1 rounded-2xl border border-s4 group-hover:bg-p1/10 transition-colors">
                                        {s.icon}
                                    </div>
                                    <div className={clsx("flex items-center gap-1 font-bold", s.trend === 'up' ? 'text-green-400' : 'text-p1')}>
                                        {s.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                        {s.change}
                                    </div>
                                </div>
                                <p className="small-compact text-p4 uppercase tracking-[0.2em] mb-2">{s.label}</p>
                                <h3 className="h3 font-inter font-black italic">{s.value}</h3>
                            </div>
                            <div className="absolute top-0 right-0 w-1/2 h-full g9 opacity-50 z-1" />
                        </div>
                    ))}
                </div>

                {/* Main Dashboard Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Chart Section */}
                    <div className="lg:col-span-2 p-10 border-2 border-s3 rounded-[4rem] bg-s2/20 backdrop-blur-xl">
                        <div className="flex justify-between items-center mb-12">
                            <h4 className="h5 italic uppercase font-black">Cluster Performance</h4>
                            <select className="bg-s1 border border-s3 p-3 rounded-xl text-p4 outline-none focus:border-p1 transition-all">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                                <option>Custom Range</option>
                            </select>
                        </div>

                        <div className="h-80 flex items-end gap-3 px-2 mb-8">
                            {chartValues.map((h, i) => (
                                <div key={i} className="flex-1 bg-p1/10 rounded-t-2xl hover:bg-p1 transition-all cursor-pointer group relative" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-p1 text-s5 text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all font-bold whitespace-nowrap">
                                        CPU {h}%
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-12 gap-2 text-center">
                            {chartLabels.map((day, i) => (
                                <p key={i} className="small-compact text-p4 uppercase tracking-[0.2em]">{day}</p>
                            ))}
                        </div>
                    </div>

                    {/* Activity Section */}
                    <div className="p-10 border-2 border-s3 rounded-[4rem] bg-g7 flex flex-col">
                        <div className="flex justify-between items-center mb-10">
                            <h4 className="h5 italic uppercase font-black">Live Feed</h4>
                            <MoreHorizontal className="text-p4 cursor-pointer" />
                        </div>
                        <div className="space-y-8 flex-1">
                            {recentActivity.map((act, i) => (
                                <div key={i} className="flex gap-5 items-start">
                                    <div className={clsx("size-3 rounded-full mt-2 ring-4 ring-offset-4 ring-offset-s1",
                                        act.status === 'Completed' ? 'bg-green-500 ring-green-500/20' :
                                            act.status === 'In Progress' ? 'bg-p2 ring-p2/20' : 'bg-p1 ring-p1/20')} />
                                    <div>
                                        <p className="body-3 text-p5 font-bold mb-1">{act.user}</p>
                                        <p className="small-1 text-p4 mb-2">{act.action}</p>
                                        <p className="small-compact text-p4/60 uppercase text-[10px] tracking-widest">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link to="/resources" className="mt-12 w-full p-5 border-2 border-s3 rounded-2xl font-bold uppercase hover:bg-s3 transition-all text-center">View History</Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <Link to="/features" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Operations Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Feature Deep Dive</h4>
                        <p className="body-3 text-p4">Understand platform primitives that power all dashboard metrics and automation.</p>
                    </Link>
                    <Link to="/solutions" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Operations Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Solution Templates</h4>
                        <p className="body-3 text-p4">Adopt ready blueprints for industry-specific workflows and process automation.</p>
                    </Link>
                    <Link to="/enterprise" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
                        <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Operations Toolkit</p>
                        <h4 className="h6 text-p5 mb-3">Enterprise Modules</h4>
                        <p className="body-3 text-p4">Open department-specific pages and connect metrics to strategic outcomes.</p>
                    </Link>
                </div>

                <PageEnhancementSections
                    sectionLabel="Operational Intelligence"
                    sectionTitle="Measure, Decide, Improve"
                    sectionDescription="A control-loop approach for enterprise operations teams."
                    priorities={[
                        { title: "Signal Clarity", description: "Surface the right KPIs and remove noise from decision workflows." },
                        { title: "Cross-Team Visibility", description: "Unify platform, security, and business metrics in one view." },
                        { title: "Continuous Optimization", description: "Turn observed patterns into automation and policy improvements." },
                    ]}
                    roadmap={[
                        { title: "Instrument", description: "Define observability baselines and event-driven reporting." },
                        { title: "Operate", description: "Run real-time monitoring with response ownership and escalation paths." },
                        { title: "Improve", description: "Apply trend insights to reduce risk and improve delivery velocity." },
                    ]}
                    actions={[
                        { to: "/security", title: "Correlate Risk Signals", description: "Connect operational alerts with governance controls." },
                        { to: "/resources", title: "Adopt Ops Playbooks", description: "Use practical guides for ongoing performance tuning." },
                        { to: "/enterprise", title: "Navigate Domain Dashboards", description: "Open domain-specific pages for functional leaders." },
                    ]}
                />

                <PageProofSection
                    label="Operations Proof"
                    title="Command Center Performance"
                    description="The dashboard closes the loop between telemetry, decisions, and business outcomes."
                    metrics={[
                        { value: "88%", label: "Alert accuracy" },
                        { value: "31%", label: "Reduced time-to-resolution" },
                        { value: "24/7", label: "Monitoring coverage" },
                        { value: "15%", label: "Resource efficiency gain" },
                    ]}
                    useCases={[
                        { title: "Incident Coordination", description: "Drive faster recovery through shared live context and ownership." },
                        { title: "Cost and Capacity Control", description: "Use operational trends to optimize spend without service impact." },
                    ]}
                    primaryAction={{ to: "/enterprise", label: "Open domain dashboards" }}
                    secondaryAction={{ to: "/resources", label: "Use ops playbooks" }}
                />
            </div>
        </div>
    );
};

export default Dashboard;
