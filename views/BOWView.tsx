import React, { useState } from 'react';
import { MOCK_BOWS } from '../constants.ts';
import { BOWEntity } from '../types';

const BOWView: React.FC = () => {
  const [selectedBOW, setSelectedBOW] = useState<BOWEntity | null>(null);

  const cardClip = {
    clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
  };

  const modalClip = {
    clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)',
  };

  const headerClip = {
    clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)',
  };

  return (
    <div className="relative py-6 px-4">
      <div className="flex flex-col items-center justify-center mb-10">
        <div className="bg-bio-red/10 border-b border-bio-red/50 px-10 py-2" style={headerClip}>
          <h1 className="text-2xl md:text-4xl font-tech font-bold text-white tracking-[0.2em] text-shadow-red">
            B.O.W. DATABASE
          </h1>
        </div>
        <span className="text-[10px] text-gray-500 font-mono tracking-[0.5em] mt-2">RESTRICTED ACCESS // LEVEL 5</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {MOCK_BOWS.map((bow) => (
          <div key={bow.id} onClick={() => setSelectedBOW(bow)} className="group relative cursor-pointer">
            <div
              className="relative bg-gray-900/80 backdrop-blur-sm transition-all duration-300 group-hover:bg-gray-800"
              style={cardClip}
            >
              <div className="h-64 w-full relative overflow-hidden border-b-2 border-bio-red/20">
                <img
                  src={bow.image}
                  alt={bow.name}
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute top-0 right-0 bg-black/60 px-2 py-1 border-l border-b border-bio-red/50">
                  <span className="text-bio-red font-mono text-xs font-bold">{bow.id}</span>
                </div>
              </div>

              <div className="p-4 relative">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-xl font-tech font-bold text-white group-hover:text-bio-red transition-colors">
                    {bow.name}
                  </h3>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Class</span>
                    <span className="text-xs font-mono text-gray-300">{bow.type}</span>
                  </div>
                </div>

                <div className="w-full h-1 bg-gray-800 mb-4 flex">
                  <div className="h-full bg-bio-red" style={{ width: `${(bow.hp / bow.maxHp) * 100}%` }}></div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-umbrella-blue"></span>
                    <span>DEF: {bow.defenseLevel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-yellow-400"></span>
                    <span>PWR: {bow.combatPower}</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 border border-white/5 group-hover:border-bio-red/40 pointer-events-none" style={cardClip}></div>
            </div>
          </div>
        ))}
      </div>

      {selectedBOW && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md">
          <div
            className="relative w-full max-w-6xl max-h-[90vh] bg-gray-900 border border-gray-700 flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden"
            style={modalClip}
          >
            <button
              onClick={() => setSelectedBOW(null)}
              className="absolute top-0 right-0 z-20 bg-bio-red/20 text-bio-red hover:bg-bio-red hover:text-white px-6 py-2 font-mono text-sm transition-colors border-l border-b border-bio-red/50"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
            >
              CLOSE TERMINAL
            </button>

            <div className="w-full md:w-1/3 bg-black/50 border-r border-gray-700 relative flex flex-col">
              <div className="h-1/2 relative overflow-hidden border-b border-gray-700">
                <img src={selectedBOW.image} className="w-full h-full object-cover opacity-80" alt="Detail" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_2px,rgba(0,0,0,0.5)_2px)] bg-[size:100%_4px] pointer-events-none"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-bio-red text-black font-bold px-2 py-0.5 text-xs font-mono">{selectedBOW.id}</span>
                </div>
              </div>

              <div className="h-1/2 p-6 space-y-6 overflow-y-auto">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                    Vital Statistics
                  </span>
                  <StatRow label="HEALTH POINT" value={`${selectedBOW.hp}/${selectedBOW.maxHp}`} color="text-bio-green" />
                  <StatRow label="MUTATION LEVEL" value={selectedBOW.mutationLevel} color="text-purple-400" />
                  <StatRow label="THREAT CLASS" value={selectedBOW.defenseLevel} color="text-bio-red" />
                  <StatRow label="SYNCHRONIZATION" value={`${selectedBOW.affection}%`} color="text-pink-400" />
                </div>

                <div className="bg-white/5 p-4 border-l-2 border-yellow-500">
                  <div className="flex items-center gap-2 mb-2 text-yellow-500">
                    <span className="font-bold font-mono text-xs">STATUS REPORT</span>
                  </div>
                  <p className="text-gray-400 text-xs font-mono uppercase">{selectedBOW.status}</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3 bg-gradient-to-b from-gray-900/70 via-black/70 to-gray-900/80 p-8 overflow-y-auto">
              <div className="mb-8">
                <h2 className="text-5xl font-tech font-bold text-white mb-2 text-shadow-glow">{selectedBOW.name}</h2>
                <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                  <span>TYPE: {selectedBOW.type}</span>
                  <span>//</span>
                  <span>COMBAT POWER: {selectedBOW.combatPower}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="lg:col-span-2">
                  <SectionHeader title="SUBJECT ANALYSIS" />
                  <p className="text-gray-300 font-sans leading-relaxed border-l-2 border-gray-600 pl-4 py-1">
                    {selectedBOW.description}
                  </p>
                </div>

                <div>
                  <SectionHeader title="EQUIPMENT" />
                  <div className="space-y-2">
                    <InfoBlock label="WEAPON" value={selectedBOW.equipment.weapon} />
                    <InfoBlock label="ARMOR" value={selectedBOW.equipment.armor} />
                    <InfoBlock label="ACCESSORY" value={selectedBOW.equipment.accessory} />
                  </div>
                </div>

                <div>
                  <SectionHeader title="GENETIC TRAITS" />
                  <div className="space-y-2">
                    {selectedBOW.traits.map((trait, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 p-2">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-bio-green font-bold text-xs">{trait.name}</span>
                          <span className="text-[9px] text-gray-600 font-mono">SIG</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-mono">{trait.effect}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center gap-2 mb-4">
    <span className="text-[10px] font-mono text-gray-500">//</span>
    <h3 className="font-mono text-sm font-bold text-gray-400 uppercase tracking-widest">{title}</h3>
    <div className="flex-1 h-px bg-gray-700"></div>
  </div>
);

const StatRow: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="flex justify-between items-center border-b border-gray-700/50 pb-1">
    <span className="text-[10px] text-gray-500 font-mono">{label}</span>
    <span className={`text-sm font-bold font-tech ${color}`}>{value}</span>
  </div>
);

const InfoBlock: React.FC<{ label: string; value: string | null }> = ({ label, value }) => (
  <div className="bg-black/30 border-l-2 border-umbrella-blue pl-3 py-2">
    <span className="block text-[9px] text-gray-500 font-mono uppercase mb-0.5">{label}</span>
    <span className="block text-sm font-bold text-white">{value || 'N/A'}</span>
  </div>
);

export default BOWView;
