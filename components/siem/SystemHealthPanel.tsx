'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, HardDrive, Database, Activity } from 'lucide-react';

export function SystemHealthPanel() {
  const [metrics, setMetrics] = useState({
    cpu: 45,
    memory: 62,
    disk: 38,
    logIngestionRate: 12500,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        cpu: Math.floor(Math.random() * 30 + 40),
        memory: Math.floor(Math.random() * 20 + 55),
        disk: Math.floor(Math.random() * 15 + 30),
        logIngestionRate: Math.floor(Math.random() * 5000 + 10000),
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const healthItems = [
    { label: 'CPU Usage', value: metrics.cpu, icon: Cpu, color: '#00b8d4', unit: '%' },
    { label: 'Memory', value: metrics.memory, icon: Database, color: '#e91e63', unit: '%' },
    { label: 'Disk I/O', value: metrics.disk, icon: HardDrive, color: '#ff9800', unit: '%' },
  ];

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10" />
      <div className="relative p-6">
        <h3 className="text-xl font-semibold mb-4 text-[#00c853]">System Health</h3>

        <div className="space-y-4 mb-6">
          {healthItems.map((item, index) => (
            <motion.div
              key={item.label}
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                  <span className="text-sm text-gray-300">{item.label}</span>
                </div>
                <motion.span
                  key={item.value}
                  className="text-sm font-semibold"
                  style={{ color: item.color }}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.value}{item.unit}
                </motion.span>
              </div>
              <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#00c853]/20">
                <Activity className="w-4 h-4 text-[#00c853]" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Log Ingestion Rate</p>
                <motion.p
                  key={metrics.logIngestionRate}
                  className="text-lg font-bold text-[#00c853]"
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {metrics.logIngestionRate.toLocaleString()}
                </motion.p>
              </div>
            </div>
            <span className="text-xs text-gray-500">events/sec</span>
          </div>
        </div>
      </div>
    </div>
  );
}
