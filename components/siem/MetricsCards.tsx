'use client';

import { motion } from 'framer-motion';
import { Clock, Target, AlertTriangle, Bell } from 'lucide-react';
import type { Metrics } from '@/lib/siem-types';

interface MetricsCardsProps {
  metrics: Metrics;
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  const cards = [
    {
      title: 'Mean Time To Detect',
      value: `${metrics.mttd}s`,
      icon: Clock,
      color: '#00c853',
    },
    {
      title: 'Detection Rate',
      value: `${metrics.detectionRate}%`,
      icon: Target,
      color: '#00b8d4',
    },
    {
      title: 'False Positive Rate',
      value: `${metrics.falsePositiveRate}%`,
      icon: AlertTriangle,
      color: '#ff9800',
    },
    {
      title: 'Total Alerts',
      value: metrics.totalAlerts.toLocaleString(),
      icon: Bell,
      color: '#e91e63',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          className="relative group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-colors" />
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: `radial-gradient(circle at center, ${card.color}20, transparent)`,
            }}
          />

          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: `${card.color}20` }}
              >
                <card.icon className="w-6 h-6" style={{ color: card.color }} />
              </div>
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: card.color }}
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <h3 className="text-gray-400 text-sm mb-2">{card.title}</h3>
            <motion.p
              className="text-3xl font-bold"
              key={card.value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {card.value}
            </motion.p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
