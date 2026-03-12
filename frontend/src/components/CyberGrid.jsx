import React from 'react';
import { motion } from 'framer-motion';

const CyberGrid = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 bg-[#020617] overflow-hidden">
            {/* Animated Cyan Grid */}
            <motion.div
                className="absolute inset-[-100%] opacity-[0.1]"
                style={{
                    backgroundImage: `linear-gradient(to right, #22d3ee 1px, transparent 1px), linear-gradient(to bottom, #22d3ee 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
                animate={{
                    x: [0, -50],
                    y: [0, -50],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* Scanline Effect */}
            <div className="scanline" />

            {/* Dark Vignette for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]" />
        </div>
    );
};

export default CyberGrid;
