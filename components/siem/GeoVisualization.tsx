'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

interface GeoVisualizationProps {
  threats: Array<{ lat: number; lon: number; id: string }>;
}

export function GeoVisualization({ threats }: GeoVisualizationProps) {
  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-xl backdrop-blur-sm border border-white/10" />
      <div className="relative p-6">
        <h3 className="text-xl font-semibold mb-4 text-[#00c853]">Global Threat Map</h3>
        <div className="bg-black/30 rounded-lg p-4">
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              scale: 150,
            }}
            style={{
              width: '100%',
              height: 'auto',
            }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#1a1a1a"
                    stroke="#333"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#2a2a2a', outline: 'none' },
                      pressed: { outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>
            <AnimatePresence>
              {threats.map((threat) => (
                <Marker key={threat.id} coordinates={[threat.lon, threat.lat]}>
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.circle
                      r={4}
                      fill="#ef4444"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    <motion.circle
                      r={4}
                      fill="transparent"
                      stroke="#ef4444"
                      strokeWidth={1}
                      animate={{
                        r: [4, 12, 20],
                        opacity: [1, 0.5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </motion.g>
                </Marker>
              ))}
            </AnimatePresence>
          </ComposableMap>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-gray-400">Active Threats</span>
          </div>
          <div className="text-gray-500">|</div>
          <div className="text-gray-400">
            Total Detected: <span className="text-[#00c853] font-semibold">{threats.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
