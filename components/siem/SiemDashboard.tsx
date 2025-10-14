'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { MetricsCards } from './MetricsCards';
import { ChartsSection } from './ChartsSection';
import { LiveAlertsTable } from './LiveAlertsTable';
import { GeoVisualization } from './GeoVisualization';
import { AttackTimeline } from './AttackTimeline';
import { ThreatIntelPanel } from './ThreatIntelPanel';
import { SystemHealthPanel } from './SystemHealthPanel';
import { generateAlert, generateMetrics } from '@/lib/siem-data';
import type { Alert, Metrics } from '@/lib/siem-types';

export function SiemDashboard() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [metrics, setMetrics] = useState<Metrics>(generateMetrics());
  const [geoThreats, setGeoThreats] = useState<Array<{ lat: number; lon: number; id: string }>>([]);

  useEffect(() => {
    const initialAlerts = Array.from({ length: 8 }, () => generateAlert());
    setAlerts(initialAlerts);

    const alertInterval = setInterval(() => {
      const newAlert = generateAlert();
      setAlerts(prev => [newAlert, ...prev.slice(0, 49)]);

      setGeoThreats(prev => [
        { lat: newAlert.sourceLat, lon: newAlert.sourceLon, id: newAlert.id },
        ...prev.slice(0, 9)
      ]);
    }, Math.random() * 5000 + 5000);

    const metricsInterval = setInterval(() => {
      setMetrics(generateMetrics());
    }, 3000);

    return () => {
      clearInterval(alertInterval);
      clearInterval(metricsInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,200,83,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,200,83,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-4 py-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MetricsCards metrics={metrics} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ChartsSection />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <LiveAlertsTable alerts={alerts} />
            </motion.div>

            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ThreatIntelPanel />
              <SystemHealthPanel />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GeoVisualization threats={geoThreats} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <AttackTimeline alerts={alerts.slice(0, 10)} />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
