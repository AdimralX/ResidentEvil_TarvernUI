import React from 'react';
import { HealthStatus } from '../types';

interface ECGGraphProps {
  status: HealthStatus;
}

const ECGGraph: React.FC<ECGGraphProps> = ({ status }) => {
  let colorClass = 'stroke-bio-green';
  if (status === HealthStatus.CAUTION) colorClass = 'stroke-bio-yellow';
  if (status === HealthStatus.DANGER) colorClass = 'stroke-bio-red';
  if (status === HealthStatus.POISON) colorClass = 'stroke-purple-500';

  return (
    <div className="relative h-12 w-32 bg-black/50 border border-gray-800 rounded overflow-hidden flex items-center justify-center">
      {/* Grid background */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-2 gap-px opacity-20">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bg-green-900/30"></div>
        ))}
      </div>

      <svg viewBox="0 0 100 20" className="w-full h-full relative z-10">
        <path
          d="M0 10 L10 10 L15 2 L20 18 L25 10 L35 10 L40 10 L45 5 L50 15 L55 10 L100 10"
          fill="none"
          strokeWidth="2"
          className={`${colorClass} animate-ecg drop-shadow-md`}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      
      {/* Moving overlay to simulate sweep */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/80 animate-pulse-slow"></div>
    </div>
  );
};

export default ECGGraph;