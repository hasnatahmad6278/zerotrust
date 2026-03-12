import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, KeyRound, UserCircle } from 'lucide-react';
import MatrixRain from '../components/MatrixRain';
import axios from 'axios';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const res = await axios.post('http://localhost:5005/api/auth/login', { username, password });
            localStorage.setItem('zeroTrustToken', res.data.token);
            localStorage.setItem('zeroTrustRole', res.data.role);

            setIsSuccess(true);
            setIsLoading(false);

            // Artificial delay to show the "INITIALIZING UPLINK" loader
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        } catch (err) {
            setIsLoading(false);
            setError('ACCESS DENIED. Invalid Credentials.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-mono">
            <MatrixRain />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-panel p-10 max-w-md w-full relative z-10 cyber-card"
            >
                <div className="flex justify-center mb-6">
                    <ShieldAlert className={`w-16 h-16 ${isSuccess ? 'text-cyber-neon' : 'text-cyber-cyan'} drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]`} />
                </div>
                <h1 className="text-3xl text-center font-bold text-cyber-cyan mb-2 tracking-widest uppercase">Zero Trust</h1>
                <p className="text-center text-gray-400 mb-8 text-sm uppercase tracking-tighter">Authentication Gateway</p>

                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ x: -10 }}
                            animate={{ x: [-10, 10, -10, 10, 0] }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="bg-cyber-warn/10 border border-cyber-warn text-cyber-warn p-3 rounded mb-6 text-sm text-center font-bold uppercase tracking-tighter"
                        >
                            {error}
                        </motion.div>
                    )}

                    {isSuccess && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-cyber-neon/10 border border-cyber-neon text-cyber-neon p-3 rounded mb-6 text-sm text-center font-bold animate-pulse"
                        >
                            INITIALIZING UPLINK... STANDBY
                        </motion.div>
                    )}
                </AnimatePresence>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="relative">
                        <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-cyan/50 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="IDENTIFIER"
                            className="w-full border border-cyber-cyan/30 rounded px-10 py-3 text-cyan-50 focus:outline-none focus:border-cyber-cyan/80 transition-all cyber-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            disabled={isLoading || isSuccess}
                        />
                    </div>
                    <div className="relative">
                        <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-cyan/50 w-5 h-5" />
                        <input
                            type="password"
                            placeholder="PASSPHRASE"
                            className="w-full border border-cyber-cyan/30 rounded px-10 py-3 text-cyan-50 focus:outline-none focus:border-cyber-cyan/80 transition-all cyber-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading || isSuccess}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading || isSuccess}
                        className={`w-full py-3 bg-cyber-cyan/10 border border-cyber-cyan/50 text-cyber-cyan font-bold rounded tracking-widest transition-all neon-button disabled:opacity-50 uppercase`}
                    >
                        {isLoading ? 'PROCESSING...' : isSuccess ? 'UPLINK ACTIVE' : 'INITIATE UPLINK'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
