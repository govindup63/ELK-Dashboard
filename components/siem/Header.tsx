'use client';

import { motion } from 'framer-motion';
import { Shield, Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#00c853]/20 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,200,83,0.2),transparent_50%)]" />

      <div className="relative container mx-auto px-4 py-12">
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <motion.div
              className="relative"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Shield className="w-12 h-12 text-[#00c853]" />
              <motion.div
                className="absolute inset-0 rounded-full bg-[#00c853]/20 blur-xl"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-[#00c853] to-white bg-clip-text text-transparent font-orbitron">
                SIEM Threat Detection Dashboard
              </h1>
              <p className="text-gray-400 mt-2 text-sm md:text-base">
                Simulated APT Monitoring with ELK-Inspired Pipeline
              </p>
            </div>
          </div>

          <motion.div
            className="flex items-center gap-2 bg-[#00c853]/10 border border-[#00c853]/30 rounded-full px-4 py-2 backdrop-blur-sm"
            animate={{ boxShadow: ['0 0 10px rgba(0,200,83,0.3)', '0 0 20px rgba(0,200,83,0.6)', '0 0 10px rgba(0,200,83,0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Activity className="w-4 h-4 text-[#00c853]" />
            </motion.div>
            <span className="text-[#00c853] font-semibold text-sm">LIVE</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00c853] to-transparent" />
    </header>
  );
}
