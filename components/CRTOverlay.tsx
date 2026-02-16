import React from 'react';

const CRTOverlay: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden select-none">
      {/* Scanlines */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(18,16,16,0.1)] to-transparent bg-[length:100%_4px] animate-scanline pointer-events-none"
        style={{ backgroundSize: '100% 4px' }}
      ></div>
      
      {/* Static Noise (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      ></div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)] pointer-events-none"></div>
      
      {/* Screen Curvature / RGB Shift simulation via border (optional, kept simple for performance) */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.9)] pointer-events-none"></div>
    </div>
  );
};

export default CRTOverlay;
