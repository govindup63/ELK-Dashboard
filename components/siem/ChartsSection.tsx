'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { ChartDataPoint } from '@/lib/siem-types';

export function ChartsSection() {
  const [alertData, setAlertData] = useState<ChartDataPoint[]>([]);
  const [falsePositiveData, setFalsePositiveData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    const initialAlertData = Array.from({ length: 20 }, (_, i) => ({
      time: `${i}m`,
      value: Math.floor(Math.random() * 50 + 20),
    }));
    setAlertData(initialAlertData);

    const initialFPData = Array.from({ length: 10 }, (_, i) => ({
      time: `${i * 2}m`,
      value: Math.floor(Math.random() * 10 + 2),
    }));
    setFalsePositiveData(initialFPData);

    const interval = setInterval(() => {
      setAlertData(prev => {
        const newData = [...prev.slice(1), {
          time: `${parseInt(prev[prev.length - 1].time) + 1}m`,
          value: Math.floor(Math.random() * 50 + 20),
        }];
        return newData;
      });

      setFalsePositiveData(prev => {
        const newData = [...prev.slice(1), {
          time: `${parseInt(prev[prev.length - 1].time) + 2}m`,
          value: Math.floor(Math.random() * 10 + 2),
        }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        className="relative group"
        whileHover={{ scale: 1.01 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10 group-hover:border-[#00c853]/30 transition-colors" />
        <div className="relative p-6">
          <h3 className="text-xl font-semibold mb-4 text-[#00c853]">Alerts per Minute</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={alertData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #00c853',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#00c853"
                strokeWidth={2}
                dot={{ fill: '#00c853', r: 4 }}
                animationDuration={500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        className="relative group"
        whileHover={{ scale: 1.01 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10 group-hover:border-[#ff9800]/30 transition-colors" />
        <div className="relative p-6">
          <h3 className="text-xl font-semibold mb-4 text-[#ff9800]">False Positive Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={falsePositiveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #ff9800',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill="#ff9800" animationDuration={500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
