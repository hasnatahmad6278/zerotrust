import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Cpu, ShieldAlert, Radio } from 'lucide-react';

const SocialBot = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'CONNECTION ESTABLISHED. SYSTEM READY FOR INTERACTION.' }
    ]);
    const [input, setInput] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsBotTyping(true);

        // Simulate bot response
        setTimeout(() => {
            const botResponses = [
                "URGENT: YOUR SECURITY CLEARANCE IS UNDER REVIEW. PLEASE CONFIRM IDENTITY.",
                "DEEPFAKE PROTOCOL DETECTED IN INCOMING STREAM. EXERCISING CAUTION.",
                "PHISHING SIGNATURE MATCHED IN ATTACHED METADATA.",
                "UNUSUAL PSYCHOLOGICAL PATTERN DETECTED IN TRANSMISSION.",
                "SYSTEM ADVISORY: DO NOT REVEAL CRYPTOGRAPHIC KEYS TO EXTERNAL NODES."
            ];
            const botText = botResponses[Math.floor(Math.random() * botResponses.length)];
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: botText }]);
            setIsBotTyping(false);
        }, 1200);
    };

    return (
        <div className="cyber-module-card h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-cyan-500/20 pb-4">
                <MessageSquare className="w-8 h-8 text-[#22d3ee]" />
                <h2 className="text-2xl font-bold tracking-widest text-[#22d3ee] uppercase cyber-header">Social Bot Simulation</h2>
            </div>

            <div className="flex-1 flex flex-col bg-black/40 border border-gray-800 rounded-lg overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, x: m.sender === 'user' ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] p-4 rounded-lg text-sm border ${m.sender === 'user'
                                ? 'bg-cyber-cyan/10 border-cyber-cyan/30 text-cyan-50'
                                : 'bg-gray-900/80 border-gray-700 text-gray-300'
                                } shadow-[0_4px_10px_rgba(0,0,0,0.3)] backdrop-blur-md`}>
                                <div className="mb-1 flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest opacity-50">
                                    {m.sender === 'user' ? (
                                        <><span>Local Node</span><Radio className="w-2 h-2 text-cyber-cyan" /></>
                                    ) : (
                                        <><span>Remote Influence Bot</span><Cpu className="w-2 h-2 text-cyber-warn" /></>
                                    )}
                                </div>
                                <p className="leading-relaxed">{m.text}</p>
                            </div>
                        </motion.div>
                    ))}
                    {isBotTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="bg-gray-900/50 p-2 rounded-lg text-xs text-cyber-cyan animate-pulse">
                                INCOMING DATA STREAMING...
                            </div>
                        </motion.div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                <form onSubmit={sendMessage} className="p-4 border-t border-gray-800 bg-gray-950/50 flex gap-4">
                    <input
                        type="text"
                        placeholder="Transmit response to potential threat..."
                        className="flex-1 bg-gray-900 border border-cyber-cyan/20 rounded px-6 py-3 text-cyan-50 focus:outline-none focus:border-cyber-cyan transition-all cyber-input uppercase text-xs font-bold tracking-widest"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isBotTyping}
                    />
                    <button
                        type="submit"
                        disabled={isBotTyping || !input.trim()}
                        className="cyber-button px-8"
                    >
                        SEND
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SocialBot;
