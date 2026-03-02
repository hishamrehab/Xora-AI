import React from 'react';
import { BarChart, Users, Settings, PlusCircle, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, Bell, Mail } from 'lucide-react';
import clsx from 'clsx';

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

    return (
        <div className="pt-40 pb-20 bg-s1 min-h-screen">
            <div className="container">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                    <div>
                        <h1 className="h4 text-p5 uppercase italic font-black mb-2">Workspace Overview</h1>
                        <p className="body-3 text-p4 tracking-widest">REAL-TIME PERFORMANCE MONITORING</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex gap-4 p-2 bg-s2 border border-s3 rounded-2xl">
                            <button className="p-3 hover:bg-s3 rounded-xl text-p4 hover:text-p1 transition-all"><Bell size={20} /></button>
                            <button className="p-3 hover:bg-s3 rounded-xl text-p4 hover:text-p2 transition-all"><Mail size={20} /></button>
                        </div>
                        <button className="p-5 px-8 bg-p1 text-s5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                            <PlusCircle size={20} /> Create New Instance
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {stats.map((s, i) => (
                        <div key={i} className="p-10 border-2 border-s3 rounded-[3rem] bg-g7 relative group hover:border-p1 transition-all">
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

                        <div className="h-80 flex items-end gap-5 px-4 mb-8">
                            {[45, 72, 38, 91, 56, 88, 62, 75, 50, 95, 68, 82].map((h, i) => (
                                <div key={i} className="flex-1 bg-p1/10 rounded-t-2xl hover:bg-p1 transition-all cursor-pointer group relative" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-p1 text-s5 text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all font-bold whitespace-nowrap">
                                        CPU {h}%
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-4 text-center">
                            {["Mon", "Tue", "Wed", "Thu"].map((day, i) => (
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
                        <button className="mt-12 w-full p-5 border-2 border-s3 rounded-2xl font-bold uppercase hover:bg-s3 transition-all">View History</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
