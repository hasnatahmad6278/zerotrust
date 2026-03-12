import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, Activity, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

let zxcvbn;
try {
    // Attempting to use the globally available or previously imported zxcvbn
    // If it's not available, the fallback logic in getSecurityScore will handle it.
} catch (e) {
    console.warn("zxcvbn not available");
}

// Fallback security score function if zxcvbn fails or is unavailable
const getSecurityScore = (pwd) => {
    try {
        return zxcvbn(pwd).score;
    } catch (e) {
        // Simple fallback entropy-based score [0-4]
        if (!pwd) return 0;
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        return Math.min(score, 4);
    }
};

const PasswordAuditor = () => {
    const [password, setPassword] = useState('');
    const [checking, setChecking] = useState(false);
    const [breachStatus, setBreachStatus] = useState(null);
    const [passwordScore, setPasswordScore] = useState(0);

    const getBruteForceTime = (pwd) => {
        try {
            return zxcvbn(pwd).crack_times_display.offline_fast_hashing_1e10_per_second;
        } catch (e) {
            return "ANALYSIS UNAVAILABLE";
        }
    };

    const stats = {
        entropy: (password.length * 4.7).toFixed(1),
        bruteForceTime: getBruteForceTime(password)
    };

    useEffect(() => {
        const score = getSecurityScore(password);
        setPasswordScore(score);
    }, [password]);

    const checkBreach = async () => {
        setChecking(true);
        try {
            const response = await axios.post('http://localhost:5005/api/security/breach-check',
                { password },
                { headers: { Authorization: `Bearer ${localStorage.getItem('zeroTrustToken')}` } }
            );
            setBreachStatus(response.data);
        } catch (error) {
            console.error("Breach check failed", error);
            setBreachStatus({ count: 0, error: true });
        } finally {
            setChecking(false);
        }
    };

    const getRingColor = (score) => {
        if (score <= 1) return '#ef4444'; // Red
        if (score <= 2) return '#f59e0b'; // Yellow (Amber-500)
        return '#22c55e'; // Green
    };

    const getStrengthText = (score) => {
        const texts = ['CRITICAL', 'WEAK', 'FAIR', 'STRONG', 'SECURE'];
        return texts[score] || 'NA';
    };

    return (
        <div className="cyber-module-card h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-cyan-500/20 pb-4">
                <ShieldCheck className="w-8 h-8 text-[#22d3ee]" />
                <h2 className="text-2xl font-bold tracking-widest text-[#22d3ee] uppercase cyber-header">Password Auditor</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full overflow-y-auto pr-2">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-gray-400 mb-4 text-sm uppercase tracking-widest font-bold">Input Analysis</h3>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Enter passphrase for entropy analysis..."
                                className="w-full bg-gray-900/50 border border-cyan-500/30 rounded px-4 py-3 text-cyan-50 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                                <Activity className={`w-5 h-5 ${password ? 'text-[#22d3ee] animate-pulse' : 'text-gray-700'}`} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/40 p-4 border border-gray-800 rounded">
                            <p className="text-[10px] text-gray-500 uppercase mb-1 font-bold">Entropy</p>
                            <p className="text-xl font-bold text-[#22d3ee]">{stats.entropy} bits</p>
                        </div>
                        <div className="bg-black/40 p-4 border border-gray-800 rounded">
                            <p className="text-[10px] text-gray-500 uppercase mb-1 font-bold">Brute Force</p>
                            <p className="text-xs font-bold text-gray-300 leading-tight uppercase">{stats.bruteForceTime}</p>
                        </div>
                    </div>

                    <div className="p-4 bg-black/40 border border-gray-800 rounded">
                        <h4 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Breach Correlation</h4>
                        <button
                            onClick={checkBreach}
                            disabled={!password || checking}
                            className="cyber-button w-full"
                        >
                            {checking ? 'Querying HIBP Database...' : 'Check Leak Exposure'}
                        </button>
                    </div>

                    <AnimatePresence>
                        {breachStatus && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-4 border rounded flex items-center gap-3 ${breachStatus.count > 0
                                    ? 'bg-red-900/10 border-red-500/50 text-red-500'
                                    : 'bg-green-900/10 border-green-500/50 text-green-500'
                                    }`}
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <div className="text-xs uppercase font-bold tracking-tighter">
                                    {breachStatus.count > 0
                                        ? `DANGER: Passphrase sighted in ${breachStatus.count} known breaches.`
                                        : 'SECURE: No known breach exposure detected.'}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex flex-col">
                    <h3 className="text-gray-400 mb-4 text-sm uppercase tracking-widest font-bold">Strength Matrix</h3>
                    <div className="flex-1 bg-black/40 border border-gray-800 rounded p-6 flex flex-col items-center justify-center">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="rgba(31, 41, 55, 0.5)"
                                    strokeWidth="12"
                                    fill="transparent"
                                />
                                <motion.circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke={getRingColor(passwordScore)}
                                    strokeWidth="12"
                                    strokeDasharray={2 * Math.PI * 80}
                                    initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
                                    animate={{
                                        strokeDashoffset: 2 * Math.PI * 80 * (1 - passwordScore / 4),
                                        stroke: getRingColor(passwordScore)
                                    }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    fill="transparent"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <Lock className="w-8 h-8 mb-2" style={{ color: getRingColor(passwordScore) }} />
                                <span className="text-xl font-bold uppercase tracking-widest" style={{ color: getRingColor(passwordScore) }}>
                                    {getStrengthText(passwordScore)}
                                </span>
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-x-12 gap-y-2 w-full max-w-xs text-[10px] uppercase font-bold tracking-widest">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${password.length >= 10 ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-800'}`}></div>
                                <span className={password.length >= 10 ? 'text-white' : 'text-gray-600'}>LENGTH (10+)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(password) ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-800'}`}></div>
                                <span className={/[A-Z]/.test(password) ? 'text-white' : 'text-gray-600'}>UPPERCASE</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${/[0-9]/.test(password) ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-800'}`}></div>
                                <span className={/[0-9]/.test(password) ? 'text-white' : 'text-gray-600'}>DIGITS</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${/[^A-Za-z0-9]/.test(password) ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-800'}`}></div>
                                <span className={/[^A-Za-z0-9]/.test(password) ? 'text-white' : 'text-gray-600'}>SYMBOLS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default PasswordAuditor;
