'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import type { Alert } from '@/lib/siem-types';

interface AttackTimelineProps {
  alerts: Alert[];
}

export function AttackTimeline({ alerts }: AttackTimelineProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#eab308';
      case 'low':
        return '#22c55e';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10" />
      <div className="relative p-6">
        <h3 className="text-xl font-semibold mb-4 text-[#00c853]">Attack Timeline</h3>
        <div className="relative overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center gap-2 w-48">
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm border"
                    style={{
                      backgroundColor: `${getSeverityColor(alert.severity)}20`,
                      borderColor: `${getSeverityColor(alert.severity)}50`,
                    }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <AlertCircle
                      className="w-6 h-6"
                      style={{ color: getSeverityColor(alert.severity) }}
                    />
                  </motion.div>

                  <div className="text-center">
                    <p className="text-xs text-gray-400 mb-1">
                      {alert.timestamp.toLocaleTimeString()}
                    </p>
                    <p className="text-sm text-gray-300 font-medium mb-1">
                      {alert.severity.toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-500 font-mono">
                      {alert.sourceIp}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {alert.country}
                    </p>
                  </div>
                </div>

                {index < alerts.length - 1 && (
                  <div className="absolute top-6 left-full w-4 h-px bg-gradient-to-r from-[#00c853] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
