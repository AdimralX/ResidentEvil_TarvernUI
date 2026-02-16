import React from 'react';
import { PLAYER_INITIAL_STATUS, PLACEHOLDER_IMAGE } from '../constants.ts';

const PlayerView: React.FC = () => {
  const outerCardClip = {
    clipPath: 'polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)',
  };

  const imageClip = {
    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
  };

  const statBarClip = {
    clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
  };

  return (
    <div className="py-6 px-4 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="relative bg-gray-900/80 backdrop-blur-xl border-r-2 border-umbrella-blue/50 p-1" style={outerCardClip}>
          <div className="absolute top-0 left-0 w-32 h-1 bg-umbrella-blue z-10"></div>
          <div className="absolute bottom-0 right-0 w-32 h-1 bg-umbrella-blue z-10"></div>
          <div className="absolute top-0 right-0 w-1 h-16 bg-umbrella-blue z-10"></div>
          <div className="absolute bottom-0 left-0 w-1 h-16 bg-umbrella-blue z-10"></div>

          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/3 bg-black/40 p-6 flex flex-col relative border-r border-white/10">
              <div className="relative mb-6 group">
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-800" style={imageClip}>
                  <img
                    src={PLACEHOLDER_IMAGE}
                    alt="Leon"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h1 className="text-4xl font-tech font-bold text-white uppercase tracking-tighter leading-none mb-1 text-shadow-glow">
                      {PLAYER_INITIAL_STATUS.name}
                    </h1>
                    <span className="text-umbrella-blue font-mono text-xs tracking-[0.3em] bg-blue-900/30 px-2 py-0.5 border border-umbrella-blue/30">
                      OPERATIVE
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-white/30"></div>
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-white/30"></div>
              </div>

              <div className="space-y-4">
                <SectionHeader title="BIOMETRICS" />
                <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-400">
                  <div className="bg-white/5 p-2 border-l-2 border-bio-green">
                    <span className="block text-[10px] uppercase opacity-50">Status</span>
                    <span className="text-bio-green font-bold">FINE</span>
                  </div>
                  <div className="bg-white/5 p-2 border-l-2 border-gray-600">
                    <span className="block text-[10px] uppercase opacity-50">Blood Type</span>
                    <span className="text-white">A+</span>
                  </div>
                  <div className="bg-white/5 p-2 border-l-2 border-gray-600">
                    <span className="block text-[10px] uppercase opacity-50">Height</span>
                    <span className="text-white">178 CM</span>
                  </div>
                  <div className="bg-white/5 p-2 border-l-2 border-gray-600">
                    <span className="block text-[10px] uppercase opacity-50">Weight</span>
                    <span className="text-white">70 KG</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 p-6 lg:p-8 bg-gradient-to-b from-gray-900/70 via-black/70 to-gray-900/80">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-2xl font-tech font-bold text-white tracking-widest">TACTICAL DATA</h2>
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest">S.T.A.R.S. ALPHA TEAM DATABASE</span>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="block text-4xl font-tech font-bold text-white/10">001</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <SectionHeader title="ATTRIBUTES" />
                  <div className="space-y-4">
                    <SkillBar label="STRENGTH" value={85} color="bg-red-500" clip={statBarClip} />
                    <SkillBar label="AGILITY" value={92} color="bg-yellow-400" clip={statBarClip} />
                    <SkillBar label="INTELLECT" value={78} color="bg-blue-400" clip={statBarClip} />
                    <SkillBar label="ENDURANCE" value={88} color="bg-green-500" clip={statBarClip} />
                  </div>
                </div>

                <div className="space-y-6">
                  <SectionHeader title="LOADOUT" />
                  <div className="space-y-3">
                    <LoadoutItem slot="PRIMARY" name="MATILDA" type="Handgun / 9mm" />
                    <LoadoutItem slot="SECONDARY" name="W-870" type="Shotgun / 12-Gauge" />
                    <LoadoutItem slot="MELEE" name="COMBAT KNIFE" type="Standard Issue" />
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <SectionHeader title="MISSION LOG" />
                <div className="bg-black/50 border border-white/10 p-4 font-mono text-xs h-32 overflow-y-auto">
                  <p className="mb-1 text-gray-400">
                    <span className="text-umbrella-blue">[23:42]</span> Connection established via secure protocol.
                  </p>
                  <p className="mb-1 text-gray-400">
                    <span className="text-umbrella-blue">[23:40]</span> Entered Raccoon Police Department Main Hall.
                  </p>
                  <p className="mb-1 text-gray-400">
                    <span className="text-red-500">[23:15]</span> Hostile encounter engaged. Status: Resolved.
                  </p>
                  <p className="mb-1 text-gray-400">
                    <span className="text-umbrella-blue">[22:58]</span> Communication lost with Alpha Team leader.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center gap-2 mb-4">
    <div className="w-1 h-4 bg-umbrella-blue"></div>
    <h3 className="font-tech text-lg font-bold text-white uppercase tracking-wider">{title}</h3>
    <div className="flex-1 h-px bg-gradient-to-r from-umbrella-blue/50 to-transparent"></div>
  </div>
);

const SkillBar: React.FC<{ label: string; value: number; color: string; clip: any }> = ({ label, value, color, clip }) => (
  <div>
    <div className="flex justify-between text-[10px] font-mono text-gray-400 mb-1 uppercase tracking-wider">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-2 w-full bg-gray-800" style={clip}>
      <div className={`h-full ${color}`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const LoadoutItem: React.FC<{ slot: string; name: string; type: string }> = ({ slot, name, type }) => (
  <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-2 hover:border-umbrella-blue/50 transition-colors group">
    <div className="w-10 h-10 bg-black/50 flex items-center justify-center border border-white/10 group-hover:border-umbrella-blue/50">
      <span className="text-[9px] font-mono text-gray-400">{slot}</span>
    </div>
    <div className="flex-1">
      <span className="block text-[9px] text-gray-500 font-mono uppercase tracking-wider">{slot}</span>
      <span className="block text-sm font-bold text-white font-tech tracking-wide">{name}</span>
    </div>
    <div className="text-right">
      <span className="text-[9px] text-gray-500 font-mono block uppercase">{type}</span>
    </div>
  </div>
);

export default PlayerView;
