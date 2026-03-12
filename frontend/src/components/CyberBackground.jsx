import React from 'react';
import { motion } from 'framer-motion';

const CyberBackground = () => {
    // Generate some random positions for "data nodes"
    const nodes = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 10 + 10,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-0 bg-[#020617] overflow-hidden">
            {/* Drifting Grid */}
            <motion.div
                className="absolute inset-[-100%] opacity-20"
                style={{
                    backgroundImage: `linear-gradient(to right, #0891b2 1px, transparent 1px), linear-gradient(to bottom, #0891b2 1px, transparent 1px)`,
                    backgroundSize: '100px 100px',
                }}
                animate={{
                    x: [0, -100],
                    y: [0, -100],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* Glowing Orbs / Data Nodes */}
            {nodes.map(node => (
                <motion.div
                    key={node.id}
                    className="absolute rounded-full bg-cyber-cyan/30 blur-[2px]"
                    style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        width: node.size,
                        height: node.size,
                    }}
                    animate={{
                        y: [`${node.y}%`, `${node.y - 10}%`, `${node.y}%`],
                        x: [`${node.x}%`, `${node.x + 5}%`, `${node.x}%`],
                        opacity: [0.2, 0.6, 0.2],
                    }}
                    transition={{
                        duration: node.duration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Scanline Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />
        </div>
    );
};

export default CyberBackground;
