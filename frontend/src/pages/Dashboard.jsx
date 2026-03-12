import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity, LogOut, Terminal, Bug, MessageSquare,
    Lock, ShieldAlert, Radio, LogIn, LayoutDashboard
} from 'lucide-react';
import PasswordAuditor from '../modules/PasswordAuditor';
import PrivacyAudit from '../modules/PrivacyAudit';
import PhishLab from '../modules/PhishLab';
import SocialBot from '../modules/SocialBot';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('passwords');
    const [role, setRole] = useState(localStorage.getItem('zeroTrustRole') || 'guest');
    const navigate = useNavigate();

    const menuItems = [
        { id: 'passwords', label: 'Password Auditor', icon: Lock },
        { id: 'privacy', label: 'Privacy Audit', icon: ShieldAlert },
        { id: 'phishing', label: 'Phish Lab', icon: Bug },
        { id: 'bot', label: 'Social Bot', icon: MessageSquare },
        { id: 'logs', label: 'Audit Logs', icon: Terminal, adminOnly: true },
    ];

    useEffect(() => {
        if (!localStorage.getItem('zeroTrustToken')) {
            navigate('/');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('zeroTrustToken');
        localStorage.removeItem('zeroTrustRole');
        navigate('/');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'passwords': return <PasswordAuditor />;
            case 'privacy': return <PrivacyAudit />;
            case 'phishing': return <PhishLab />;
            case 'bot': return <SocialBot />;
            case 'logs': return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="cyber-module-card flex flex-col items-center justify-center h-full text-center"
                >
                    <Activity className="w-20 h-20 text-[#22d3ee] mb-6 animate-pulse" />
                    <h2 className="text-3xl font-bold text-[#22d3ee] mb-4 tracking-widest uppercase cyber-header">System Audit Logs</h2>
                    <p className="text-gray-400 max-w-lg uppercase tracking-tighter">Live telemetry feed from worldwide nodes is currently being decrypted. Accessing decentralized ledger...</p>
                </motion.div>
            );
            default: return <PasswordAuditor />;
        }
    };

    return (
        <div className="flex h-screen overflow-hidden font-mono text-gray-200 relative z-10">
            {/* Sidebar */}
            <div className="w-72 bg-black/60 backdrop-blur-xl border-r border-cyan-500/20 p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-10 group cursor-default">
                    <div className="p-2 bg-cyan-500/10 rounded border border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
                        <Radio className="w-8 h-8 text-[#22d3ee] animate-pulse" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-[#22d3ee] tracking-widest uppercase">Zero Trust</h2>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Command Center</p>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    {menuItems.map((item) => {
                        if (item.adminOnly && role.toLowerCase() !== 'admin') return null;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] border uppercase text-sm ${activeTab === item.id
                                    ? 'bg-cyan-500/20 text-[#22d3ee] border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                                    : 'text-gray-500 hover:text-[#22d3ee] border-cyan-500/10 hover:border-cyan-500/30'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-6 border-t border-cyan-500/10">
                    <div className="flex items-center gap-3 p-4 bg-gray-900/40 rounded border border-gray-800">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                            <span className="text-[#22d3ee] font-bold">{role[0]?.toUpperCase()}</span>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[#22d3ee] uppercase">{role}</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Uplink Active</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 flex flex-col p-8 overflow-y-auto relative">
                {/* Top-Right Navigation */}
                <div className="fixed top-8 right-8 z-50">
                    <button
                        onClick={handleLogout}
                        title="Terminate Uplink"
                        className="p-3 bg-slate-900/40 backdrop-blur-xl border border-red-500/30 text-red-400 rounded-full hover:bg-red-500 hover:text-black hover:shadow-[0_0_20px_#ef4444] transition-all duration-300 group"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>

                <header className="flex justify-between items-center mb-8 bg-black/20 backdrop-blur-md p-4 rounded-lg border border-white/5 cyber-module-card">
                    <div>
                        <h1 className="text-2xl font-bold text-white uppercase tracking-wider cyber-header">{menuItems.find(i => i.id === activeTab)?.label}</h1>
                        <p className="text-xs text-gray-500 uppercase tracking-tighter">System Health: <span className="text-green-500">Nominal</span> | Encryption: <span className="text-[#22d3ee]">Quantum-Safe</span></p>
                    </div>

                    <div className="flex items-center gap-6 px-4">
                        <div className="text-right">
                            <p className="text-[10px] text-gray-500 uppercase">Threat Level</p>
                            <p className="text-sm font-bold text-green-500 uppercase tracking-widest leading-none">Low Risk</p>
                        </div>
                        <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '15%' }}
                                className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]"
                            />
                        </div>
                    </div>
                </header>

                <div className="flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20
                            }}
                            className="h-full"
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};


export default Dashboard;
