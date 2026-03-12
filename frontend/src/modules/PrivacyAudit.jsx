import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Globe, Monitor, Cpu, ShieldAlert, Loader2, Cloud } from 'lucide-react';

const PrivacyAudit = () => {
    const [networkInfo, setNetworkInfo] = useState({});
    const [deviceInfo, setDeviceInfo] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                // Mocking network info since backend is removed
                setNetworkInfo({
                    ip: '192.168.1.100',
                    isp: 'Local Network',
                    city: 'Local City',
                    country: 'US'
                });
            } catch (error) {
                console.error("IP check failed", error);
            } finally {
                setLoading(false);
            }
        };

        const parseUserAgent = () => {
            const ua = navigator.userAgent;
            let browser = "Unknown";
            let os = "Unknown";
            let version = "0";

            if (ua.indexOf("Win") !== -1) os = "Windows";
            if (ua.indexOf("Mac") !== -1) os = "MacOS";
            if (ua.indexOf("X11") !== -1) os = "Linux";
            if (ua.indexOf("Android") !== -1) os = "Android";
            if (ua.indexOf("iPhone") !== -1) os = "iOS";

            if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
            else if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
            else if (ua.indexOf("Safari") !== -1) browser = "Safari";
            else if (ua.indexOf("Edge") !== -1) browser = "Edge";

            setDeviceInfo({ browser, os, version: "Latest" });
        };

        parseUserAgent();
        fetchInfo();
    }, []);

    return (
        <div className="cyber-module-card h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6 border-b border-cyan-500/20 pb-4">
                <Fingerprint className="w-8 h-8 text-[#22d3ee]" />
                <h2 className="text-2xl font-bold tracking-widest text-[#22d3ee] uppercase cyber-header">Privacy Audit</h2>
                {loading && <Loader2 className="w-5 h-5 text-[#22d3ee] animate-spin ml-auto" />}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full overflow-y-auto pr-2">
                {/* Network Profile */}
                <div className="p-6 bg-black/40 border border-gray-800 rounded flex flex-col items-center text-center">
                    <Globe className="w-12 h-12 text-cyber-cyan mb-4" />
                    <h3 className="font-bold text-gray-300 mb-4 uppercase tracking-widest">Network Node</h3>
                    <div className="w-full space-y-4">
                        <div className="bg-gray-900 p-3 rounded border border-gray-800">
                            <p className="text-[10px] text-gray-500 uppercase mb-1">Public IP v4</p>
                            <p className="text-sm font-bold text-cyber-cyan truncate">{networkInfo.ip || '---'}</p>
                        </div>
                        <div className="bg-gray-900 p-3 rounded border border-gray-800">
                            <p className="text-[10px] text-gray-500 uppercase mb-1">Access ISP/Carrier</p>
                            <p className="text-sm font-bold text-white truncate">{networkInfo.isp || 'SCANNING...'}</p>
                        </div>
                        <div className="bg-gray-900 p-3 rounded border border-gray-800">
                            <p className="text-[10px] text-gray-500 uppercase mb-1">Geolocation</p>
                            <p className="text-sm font-bold text-white">{networkInfo.city ? `${networkInfo.city}, ${networkInfo.country}` : 'LOCATING...'}</p>
                        </div>
                    </div>
                </div>

                {/* Device Profile */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-black/40 border border-gray-800 rounded flex items-center gap-4">
                            <Monitor className="w-10 h-10 text-cyber-cyan/50" />
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase">Hardware Engine</p>
                                <p className="text-sm font-bold uppercase">{deviceInfo.os || 'UNKNOWN'}</p>
                            </div>
                        </div>
                        <div className="p-4 bg-black/40 border border-gray-800 rounded flex items-center gap-4">
                            <Cpu className="w-10 h-10 text-cyber-cyan/50" />
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase">Core Architecture</p>
                                <p className="text-sm font-bold uppercase">{deviceInfo.browser || 'UNKNOWN'} v{deviceInfo.version}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-black/40 border border-gray-800 rounded flex-1">
                        <h3 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                            <Cloud className="w-4 h-4" /> Detected Browser Metadata
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Language</p>
                                <p className="text-xs font-bold text-cyber-cyan">{navigator.language}</p>
                            </div>
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Cores</p>
                                <p className="text-xs font-bold text-cyber-cyan">{navigator.hardwareConcurrency || 'N/A'}</p>
                            </div>
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Memory</p>
                                <p className="text-xs font-bold text-cyber-cyan">{navigator.deviceMemory ? `${navigator.deviceMemory}GB` : 'N/A'}</p>
                            </div>
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Cookies</p>
                                <p className={`text-xs font-bold ${navigator.cookieEnabled ? 'text-green-500' : 'text-cyber-warn'}`}>
                                    {navigator.cookieEnabled ? 'ENABLED' : 'DISABLED'}
                                </p>
                            </div>
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Screen Resolution</p>
                                <p className="text-xs font-bold text-cyber-cyan">{window.screen.width}x{window.screen.height}</p>
                            </div>
                            <div className="p-3 bg-gray-900/60 border border-gray-800 rounded">
                                <p className="text-[10px] text-gray-500 uppercase mb-1">Connection</p>
                                <p className="text-xs font-bold text-cyber-neon uppercase">{navigator.connection?.effectiveType || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyAudit;
