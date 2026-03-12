import React, { useState } from 'react';
import { Shield, User, Settings, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const PhishLab = () => {
    const [url, setUrl] = useState('');
    
    return (
        <div className="h-full w-full bg-[#050b14] text-gray-300 font-mono p-6 flex flex-col border border-cyan-500/20 rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.05)] relative overflow-hidden">
            {/* Context/Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-cyan-500/30">
                <div className="flex items-center gap-4">
                    <Shield className="w-10 h-10 text-[#22d3ee]" />
                    <div className="leading-none">
                        <div className="text-sm tracking-[0.3em] text-[#22d3ee] mb-1">ZERO TRUST</div>
                        <div className="text-2xl font-bold tracking-widest text-white uppercase cyber-header">PHISH LAB</div>
                    </div>
                </div>
                {/* Navigation Tabs (Visual only to match design) */}
                <div className="flex gap-8 text-[11px] tracking-widest uppercase font-bold text-gray-400">
                    <span className="text-[#22d3ee] border-b-2 border-[#22d3ee] pb-2 cursor-pointer shadow-[0_1px_10px_rgba(34,211,238,0.5)]">DASHBOARD</span>
                    <span className="hover:text-gray-200 hover:border-b-2 hover:border-gray-500 pb-2 cursor-pointer transition-all">ANALYTICS</span>
                    <span className="hover:text-gray-200 hover:border-b-2 hover:border-gray-500 pb-2 cursor-pointer transition-all">ALERTS</span>
                    <span className="hover:text-gray-200 hover:border-b-2 hover:border-gray-500 pb-2 cursor-pointer transition-all">REPORTS</span>
                    <span className="hover:text-gray-200 hover:border-b-2 hover:border-gray-500 pb-2 cursor-pointer transition-all flex items-center gap-2">CONFIG <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-[pulse_2s_infinite]"></span></span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-gray-300 tracking-widest text-xs uppercase font-bold">ADMIN_ZTP-03</span>
                    <div className="w-10 h-10 rounded-full border border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] bg-cyan-900/20">
                        <User className="w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* Main Grid Workspace */}
            <div className="grid grid-cols-12 grid-rows-6 gap-6 flex-1 min-h-[500px]">
                
                {/* Column 1 - TRUST SCORE */}
                <div className="col-span-3 row-span-4 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-5 flex flex-col relative group hover:border-orange-500/40 transition-colors duration-500">
                    <div className="flex justify-between items-center mb-6 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>TRUST SCORE</span>
                        <span>...</span>
                    </div>
                    {/* Gauge placeholder */}
                    <div className="flex-1 flex flex-col items-center justify-center relative mt-4">
                        <div className="w-48 h-48 rounded-full border-[14px] border-orange-500 border-b-transparent border-r-transparent border-l-transparent animate-[spin_8s_linear_infinite] opacity-10 absolute"></div>
                        <div className="w-48 h-48 rounded-full border-[14px] border-orange-600/20 border-b-transparent relative flex flex-col items-center justify-center transform -rotate-[45deg]">
                              <div className="absolute inset-x-0 top-0 h-full w-full rounded-full border-[14px] border-orange-500 border-b-transparent border-r-transparent opacity-90 shadow-[0_0_30px_rgba(249,115,22,0.4)]"></div>
                              <div className="transform rotate-[45deg] flex flex-col items-center mt-6">
                                  <span className="text-5xl font-bold text-orange-500 truncate drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">19<span className="text-2xl text-gray-500">/100</span></span>
                                  <span className="text-[10px] whitespace-nowrap text-orange-500 tracking-widest mt-2 animate-pulse">CRITICAL ALERT</span>
                              </div>
                        </div>
                        {/* Tick marks */}
                        <div className="absolute inset-0 w-full h-full flex items-center justify-center opacity-30 pointer-events-none transform -rotate-[45deg]">
                             {[...Array(6)].map((_, i) => (
                                <div key={i} className="absolute h-[110%] w-[1px] bg-white transform" style={{rotate: `${i * 30}deg`}}></div>
                             ))}
                             <div className="absolute w-[85%] h-[85%] bg-[#0a1118] rounded-full z-10"></div>
                        </div>
                    </div>
                    {/* Stats footer */}
                    <div className="flex justify-between items-end mt-8 text-[9px] uppercase tracking-widest text-gray-400 border-t border-cyan-500/20 pt-4">
                        <div>
                            <div className="text-gray-500 mb-1">Phish detected</div>
                            <div className="text-sm text-gray-200 font-bold">247</div>
                        </div>
                        <div className="pl-4 border-l border-gray-800">
                            <div className="text-gray-500 mb-1">Active Scans</div>
                            <div className="text-sm text-gray-200 font-bold">12</div>
                        </div>
                        <div className="text-right pl-4 border-l border-gray-800">
                            <div className="text-gray-500 mb-1">Threat Level</div>
                            <div className="text-sm font-bold text-orange-500 drop-shadow-[0_0_5px_rgba(249,115,22,0.8)]">HIGH</div>
                        </div>
                    </div>
                </div>

                {/* Left Col - SYSTEM HEALTH */}
                <div className="col-span-3 row-span-1 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-5 flex flex-col justify-center gap-3">
                    <div className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">SYSTEM HEALTH</div>
                    <div className="flex justify-between items-center text-[11px] uppercase font-bold tracking-widest">
                        <span className="text-gray-500">Core Engine:</span>
                        <span className="text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">ACTIVE 98%</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] uppercase font-bold tracking-widest">
                        <span className="text-gray-500">DB Sync:</span>
                        <span className="text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">OK</span>
                    </div>
                </div>

                {/* Left Col - RECENT ALERTS */}
                <div className="col-span-3 row-span-1 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-5 flex flex-col">
                    <div className="flex justify-between items-center mb-4 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>RECENT ALERTS</span>
                        <span>...</span>
                    </div>
                    <div className="flex-1 flex flex-col text-[10px] text-gray-400 font-mono overflow-hidden">
                        <div className="grid grid-cols-3 text-gray-600 border-b border-cyan-500/20 pb-2 mb-2 uppercase">
                            <span>Timestamp</span>
                            <span>IPs</span>
                            <span>Severity</span>
                        </div>
                        <div className="grid grid-cols-3 items-center border border-orange-500/40 bg-orange-500/10 rounded px-2 py-1.5 text-orange-400 shadow-[inset_0_0_5px_rgba(249,115,22,0.2)] mb-1">
                            <span>13:55:31.387</span>
                            <span>192.168.255</span>
                            <span>FLAGGED</span>
                        </div>
                        <div className="grid grid-cols-3 items-center px-2 py-1.5 text-orange-500/70">
                            <span>13:58:04.388</span>
                            <span>192.168.253</span>
                            <span>WARNING</span>
                        </div>
                        <div className="grid grid-cols-3 items-center px-2 py-1.5 text-orange-500/70">
                            <span>13:55:04.370</span>
                            <span>192.168.253</span>
                            <span>WARNING</span>
                        </div>
                    </div>
                </div>

                {/* Middle Col - DEEP LINK VERIFIER */}
                <div className="col-span-6 row-span-2 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-6 flex flex-col relative group">
                    <div className="flex justify-between items-center mb-8 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>DEEP LINK VERIFIER</span>
                        <span>...</span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full">
                        <input 
                            type="text" 
                            className="w-full bg-[#050b14] border border-cyan-500/40 rounded px-4 py-4 text-cyan-200 text-sm focus:outline-none focus:border-cyan-400 mb-6 shadow-[inset_0_0_15px_rgba(34,211,238,0.05)] transition-all"
                            placeholder="Enter target URL or endpoint here..."
                            value={url}
                            onChange={e => setUrl(e.target.value)}
                        />
                        <div className="flex items-center gap-4">
                            <button className="bg-cyan-900/30 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 rounded flex-1 py-3 text-xs tracking-widest uppercase font-bold shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all">
                                Scan Link
                            </button>
                            <button className="bg-gray-900 hover:bg-gray-800 text-gray-400 border border-gray-700 rounded px-8 py-3 text-xs tracking-widest uppercase font-bold transition-all">
                                History
                            </button>
                            <button className="bg-gray-900 hover:bg-gray-800 text-gray-400 border border-gray-700 rounded p-3 transition-all ml-auto">
                                <Settings className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Middle Col - VERIFICATION RESULTS */}
                <div className="col-span-6 row-span-4 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-6 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none"></div>
                    <div className="flex justify-between items-center mb-6 text-[10px] tracking-widest uppercase text-gray-400 z-10">
                        <span>VERIFICATION RESULTS</span>
                        <span>...</span>
                    </div>
                    <div className="flex justify-between items-center bg-orange-500/5 border border-orange-500/30 rounded p-4 mb-8 shadow-[inset_0_0_15px_rgba(249,115,22,0.1)] z-10">
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-400 font-bold uppercase tracking-widest">URL:</span>
                            <span className="text-orange-400 tracking-wider">malicious.site/phish.php</span>
                        </div>
                        <span className="text-sm text-orange-500 font-bold tracking-widest drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]">FLAGGED</span>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-10 z-10">
                        {/* Threat stats */}
                        <div className="flex flex-col gap-6">
                            <div className="text-[10px] uppercase text-gray-500 tracking-widest mb-2 border-b border-cyan-500/20 pb-2">Threat Report</div>
                            
                            <div className="relative group">
                                <div className="flex justify-between text-xs mb-2 uppercase tracking-widest font-bold">
                                    <span className="text-gray-400">Malware:</span>
                                    <span className="text-orange-500 drop-shadow-[0_0_5px_rgba(249,115,22,0.8)]">98%</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div initial={{width:0}} animate={{width:'98%'}} transition={{duration:1.5, delay:0.2}} className="h-full bg-orange-500 shadow-[0_0_15px_#f97316]"></motion.div>
                                </div>
                            </div>

                            <div className="relative group">
                                <div className="flex justify-between text-xs mb-2 uppercase tracking-widest font-bold">
                                    <span className="text-gray-400">Phishing:</span>
                                    <span className="text-orange-500 drop-shadow-[0_0_5px_rgba(249,115,22,0.8)]">99%</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                     <motion.div initial={{width:0}} animate={{width:'99%'}} transition={{duration:1.5, delay:0.4}} className="h-full bg-orange-500 shadow-[0_0_15px_#f97316]"></motion.div>
                                </div>
                            </div>
                            
                            <div className="relative mt-2 group">
                                <div className="flex justify-between text-xs mb-2 uppercase tracking-widest font-bold">
                                    <span className="text-gray-400">Domain Age:</span>
                                    <span className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">2d</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                     <motion.div initial={{width:0}} animate={{width:'10%'}} transition={{duration:1.5, delay:0.6}} className="h-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]"></motion.div>
                                </div>
                            </div>
                        </div>

                        {/* Map placeholder */}
                        <div className="flex flex-col pl-4 border-l border-gray-800/50">
                             <div className="text-[10px] uppercase text-gray-500 tracking-widest mb-4">Threat Map</div>
                             <div className="flex-1 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAyMDAgMTAwIj48ZyBmaWxsPSIjMWU0MDU2IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjUwIiByPSI0MCIvPjwvZz48L3N2Zz4=')] bg-contain bg-no-repeat bg-center opacity-70 relative flex items-center justify-center border border-cyan-500/10 rounded overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] bg-black/20">
                                 <Globe className="w-full h-full text-cyan-900/20 p-4 border border-cyan-900/30 rounded-full scale-125" />
                                 {/* Map nodes */}
                                 <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-orange-500 rounded-full shadow-[0_0_10px_#f97316] animate-ping"></div>
                                 <div className="absolute top-1/2 left-2/3 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_12px_#f97316] animate-[pulse_1s_infinite]"></div>
                                 <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_8px_#f97316]"></div>
                                 <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee] animate-pulse"></div>
                                 <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_15px_#f97316] animate-pulse"></div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Right Col - LIVE THREAT FEED */}
                <div className="col-span-3 row-span-3 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-5 flex flex-col relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-5 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>LIVE THREAT FEED</span>
                        <span>...</span>
                    </div>
                    <div className="flex-1 font-mono text-[10px] text-gray-500 flex flex-col gap-1.5 overflow-hidden opacity-90 pl-3 border-l-2 border-cyan-500/30 h-[200px] relative">
                        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0a1118] to-transparent z-10 pointer-events-none"></div>
                        <motion.div 
                            animate={{ y: [0, -200] }} 
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            className="flex flex-col gap-1.5"
                        >
                            {[...Array(30)].map((_, i) => (
                                <div key={i} className="flex gap-3">
                                    <span className="text-gray-400">10:0{9-(i%10) > 0 ? 9-(i%10) : 1}:00</span>
                                    <span>07{8-(i%10)}</span>
                                    <span className={(i%15) === 1 || (i%15) === 4 ? 'text-orange-500/80 drop-shadow-[0_0_2px_rgba(249,115,22,0.8)]' : 'text-cyan-500/50'}>Phish data threat</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Right Col - GLOBAL PHISHING TRENDS */}
                <div className="col-span-3 row-span-3 border border-cyan-500/20 bg-[#0a1118]/80 rounded-lg p-5 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-center mb-5 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>GLOBAL PHISHING TRENDS</span>
                        <span>...</span>
                    </div>
                    <div className="flex justify-end gap-4 text-[8px] mb-3 uppercase tracking-widest text-gray-500 font-bold">
                        <span className="flex items-center gap-1.5"><div className="w-2 h-2 bg-cyan-500 shadow-[0_0_5px_#22d3ee] rounded-[1px]"></div> Graph 1</span>
                        <span className="flex items-center gap-1.5"><div className="w-2 h-2 bg-orange-500 shadow-[0_0_5px_#f97316] rounded-[1px]"></div> Graph 2</span>
                    </div>
                    <div className="flex-1 border-l border-b border-gray-700/50 relative flex items-end justify-between px-3 pt-4 pb-2 group ml-4 mb-4">
                         {/* Y Axis labels */}
                         <div className="absolute left-[-24px] top-0 bottom-3 flex flex-col justify-between text-[8px] font-mono text-gray-600">
                             <span>100</span>
                             <span>80</span>
                             <span>60</span>
                             <span>40</span>
                             <span>20</span>
                             <span>0</span>
                         </div>
                         {/* X Axis labels */}
                         <div className="absolute left-0 right-0 bottom-[-20px] flex justify-between text-[8px] text-gray-500 px-3 uppercase font-mono tracking-widest opacity-80">
                             <span>JAN</span><span>FEB</span><span>MAR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEV</span><span>DEC</span>
                         </div>

                         {/* Bar graph series */}
                         {[40, 50, 45, 60, 55, 40, 75, 55, 80].map((h, i) => (
                             <div key={i} className="flex gap-[2px] items-end h-[85%] opacity-90 relative top-1 z-10" style={{ height: `${h}%` }}>
                                 <motion.div initial={{scaleY:0}} animate={{scaleY:1}} transition={{duration:1, delay:i*0.1}} className="origin-bottom w-1.5 sm:w-2 lg:w-3 bg-cyan-500/80 border-t-2 border-cyan-300 h-full shadow-[0_0_8px_rgba(34,211,238,0.5)]"></motion.div>
                                 <motion.div initial={{scaleY:0}} animate={{scaleY:1}} transition={{duration:1, delay:(i*0.1)+0.2}} className="origin-bottom w-1 lg:w-2 bg-orange-500/80 border-t-2 border-orange-300 shadow-[0_0_8px_rgba(249,115,22,0.5)]" style={{ height: `${h * 0.7}%` }}></motion.div>
                             </div>
                         ))}
                         
                         {/* Line chart overlay SVG */}
                         <svg className="absolute inset-0 w-[110%] h-[90%] bottom-[5%] -left-[5%] overflow-visible pointer-events-none z-20" preserveAspectRatio="none">
                             <motion.polyline 
                                initial={{pathLength:0, opacity:0}}
                                animate={{pathLength:1, opacity:1}}
                                transition={{duration:2, ease:"easeInOut"}}
                                points="0,50 30,30 60,40 90,20 120,45 150,10 180,60 210,15 240,5" fill="none" stroke="#22d3ee" strokeWidth="2" filter="drop-shadow(0px 0px 4px #22d3ee)" />
                             <motion.polyline 
                                initial={{pathLength:0, opacity:0}}
                                animate={{pathLength:1, opacity:1}}
                                transition={{duration:2, delay:0.5, ease:"easeInOut"}}
                                points="0,70 30,60 60,75 90,65 120,55 150,20 180,90 210,15 240,2" fill="none" stroke="#f97316" strokeWidth="1.5" filter="drop-shadow(0px 0px 5px #f97316)" />
                         </svg>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PhishLab;

