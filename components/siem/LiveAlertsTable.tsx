'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import type { Alert } from '@/lib/siem-types';

interface LiveAlertsTableProps {
  alerts: Alert[];
}

export function LiveAlertsTable({ alerts }: LiveAlertsTableProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'low':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10" />
      <div className="relative p-6">
        <h3 className="text-xl font-semibold mb-4 text-[#00c853]">Live Alerts Feed</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Timestamp</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Alert ID</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Severity</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Source IP</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Dest IP</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">MITRE Technique</th>
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {alerts.slice(0, 10).map((alert, index) => (
                  <motion.tr
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-2 text-gray-300 whitespace-nowrap">
                      {alert.timestamp.toLocaleTimeString()}
                    </td>
                    <td className="py-3 px-2 font-mono text-xs text-gray-400">
                      {alert.id.substring(0, 16)}...
                    </td>
                    <td className="py-3 px-2">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-3 px-2 font-mono text-xs text-gray-300">
                      {alert.sourceIp}
                    </td>
                    <td className="py-3 px-2 font-mono text-xs text-gray-300">
                      {alert.destIp}
                    </td>
                    <td className="py-3 px-2 text-xs text-gray-400">
                      {alert.mitreAttack}
                    </td>
                    <td className="py-3 px-2 text-gray-300">
                      {alert.description}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
