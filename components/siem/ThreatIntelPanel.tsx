'use client';

import { motion } from 'framer-motion';
import { Globe, Database, Shield, Mail, MessageSquare, Bell } from 'lucide-react';

export function ThreatIntelPanel() {
  const enrichmentData = [
    { label: 'GeoIP', value: 'Russia → India', icon: Globe, color: '#00b8d4' },
    { label: 'Threat Feed Match', value: 'AbuseIPDB 85%', icon: Database, color: '#e91e63' },
    { label: 'DNS Resolution', value: 'malicious-domain.net', icon: Shield, color: '#ff9800' },
  ];

  const alertingChannels = [
    { name: 'Slack', icon: MessageSquare, active: true },
    { name: 'PagerDuty', icon: Bell, active: true },
    { name: 'Email', icon: Mail, active: false },
  ];

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10" />
      <div className="relative p-6">
        <h3 className="text-xl font-semibold mb-4 text-[#00c853]">Threat Intelligence</h3>

        <div className="space-y-4 mb-6">
          {enrichmentData.map((item, index) => (
            <motion.div
              key={item.label}
              className="p-4 rounded-lg border border-white/10 bg-black/20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                  <p className="text-sm text-gray-200 font-medium">{item.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10">
          <h4 className="text-sm font-semibold mb-3 text-gray-300">Alert Routing</h4>
          <div className="flex gap-3">
            {alertingChannels.map((channel, index) => (
              <motion.div
                key={channel.name}
                className={`flex-1 p-3 rounded-lg border ${
                  channel.active
                    ? 'border-[#00c853]/50 bg-[#00c853]/10'
                    : 'border-white/10 bg-black/20'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex flex-col items-center gap-2">
                  <channel.icon
                    className="w-5 h-5"
                    style={{ color: channel.active ? '#00c853' : '#666' }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: channel.active ? '#00c853' : '#666' }}
                  >
                    {channel.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
