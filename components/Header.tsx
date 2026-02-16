import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HealthStatus } from '../types';
import ECGGraph from './ECGGraph';

interface HeaderProps {
  hp: number;
  maxHp: number;
  status: HealthStatus;
  playerName: string;
  readingMode: boolean;
  saveListOpen: boolean;
  fullscreen: boolean;
  onToggleReadingMode: () => void;
  onToggleSaveList: () => void;
  onToggleFullscreen: () => void;
}

const Header: React.FC<HeaderProps> = ({
  hp,
  maxHp,
  status,
  playerName,
  readingMode,
  saveListOpen,
  fullscreen,
  onToggleReadingMode,
  onToggleSaveList,
  onToggleFullscreen,
}) => {
  const [bgmPanelOpen, setBgmPanelOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('/media/bgm-01.mp3');
  const [panelPos, setPanelPos] = useState({ top: 70, left: 20 });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const bgmButtonRef = useRef<HTMLButtonElement | null>(null);

  const bgmTracks = [
    { id: 'bgm-01', name: 'R.P.D. Night Patrol', src: '/media/bgm-01.mp3' },
    { id: 'bgm-02', name: 'Umbrella Archive', src: '/media/bgm-02.mp3' },
    { id: 'bgm-03', name: 'Outbreak Siren', src: '/media/bgm-03.mp3' },
  ];

  const updatePanelPosition = () => {
    const button = bgmButtonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    setPanelPos({
      top: rect.bottom + 10,
      left: Math.max(12, rect.left - 24),
    });
  };

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (bgmButtonRef.current?.contains(target)) return;
      setBgmPanelOpen(false);
    };

    if (bgmPanelOpen) {
      updatePanelPosition();
      document.addEventListener('mousedown', onMouseDown);
      window.addEventListener('resize', updatePanelPosition);
      window.addEventListener('scroll', updatePanelPosition, true);
    }

    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('resize', updatePanelPosition);
      window.removeEventListener('scroll', updatePanelPosition, true);
    };
  }, [bgmPanelOpen]);

  const handleChooseTrack = (src: string) => {
    setCurrentTrack(src);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = src;
    void audio.play().catch(() => {
      // Browser may block autoplay before user gesture; keep controls available.
    });
  };

  const handleToggleBgmPanel = () => {
    updatePanelPosition();
    setBgmPanelOpen(value => !value);
  };

  const getActionButtonClass = (active: boolean) =>
    `group relative overflow-hidden px-3 py-1.5 text-sm font-semibold tracking-wide border rounded-md transition-all duration-200 ` +
    (active
      ? 'border-emerald-400 text-emerald-100 bg-emerald-500/20 shadow-[0_0_14px_rgba(16,185,129,0.35)]'
      : 'border-cyan-400/40 text-cyan-100/90 bg-slate-900/60 hover:border-cyan-300 hover:text-white hover:bg-cyan-500/20 hover:shadow-[0_0_12px_rgba(34,211,238,0.35)]');

  return (
    <>
      <header className="w-full bg-gradient-to-b from-black/95 to-black/70 backdrop-blur-sm border-b border-gray-800 p-3 shadow-lg">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              ref={bgmButtonRef}
              onClick={handleToggleBgmPanel}
              className={`relative h-11 w-11 rounded-full border transition-all duration-300 ${
                bgmPanelOpen
                  ? 'border-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.45)]'
                  : 'border-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:border-cyan-200'
              }`}
              title="BGM 播放器"
            >
              <span
                className="absolute inset-0.5 rounded-full animate-spin bg-[radial-gradient(circle_at_35%_35%,#4ade80_0%,#0f172a_35%,#020617_75%)]"
                style={{ animationDuration: '4s' }}
              />
              <span className="absolute inset-[7px] rounded-full border border-white/25" />
              <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/80 bg-black" />
            </button>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-bio-green"></span>
                <span className="font-tech text-2xl font-bold tracking-widest text-white uppercase">{playerName}</span>
              </div>
              <span className="text-xs text-gray-400 font-mono tracking-widest">S.T.A.R.S. ALPHA TEAM</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span
                className={`font-tech text-xl font-bold uppercase ${
                  status === HealthStatus.FINE ? 'text-bio-green' : status === HealthStatus.DANGER ? 'text-bio-red' : 'text-bio-yellow'
                }`}
              >
                {status}
              </span>
              <span className="font-mono text-sm text-gray-500">
                {hp} / {maxHp}
              </span>
            </div>
            <ECGGraph status={status} />
          </div>

          <div className="relative flex items-center gap-3 text-gray-400">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-xs font-mono">LOCATION: R.P.D.</span>
              <span className="text-xs font-mono">TIME: 23:42:12</span>
            </div>
            <div className="h-8 w-[1px] bg-gray-700 mx-1"></div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase">
              <span className="text-bio-green">LINK</span>
              <span className="text-gray-500">STABLE</span>
            </div>
            <div className="h-8 w-[1px] bg-gray-700 mx-1"></div>
            <div className="flex items-center gap-2">
              <button onClick={onToggleReadingMode} className={getActionButtonClass(readingMode)}>
                阅读模式
              </button>
              <button onClick={onToggleSaveList} className={getActionButtonClass(saveListOpen)}>
                读档
              </button>
              <button onClick={onToggleFullscreen} className={getActionButtonClass(fullscreen)}>
                {fullscreen ? '退出全屏' : '进入全屏'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {bgmPanelOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={panelRef}
              className="fixed z-[9999] w-[320px] rounded-md border border-cyan-400/40 bg-black/90 p-3 shadow-[0_0_24px_rgba(34,211,238,0.25)] backdrop-blur-sm"
              style={{ top: panelPos.top, left: panelPos.left }}
            >
              <div className="mb-2 text-[11px] font-mono tracking-widest text-cyan-200">BGM PLAYER</div>
              <div className="space-y-1.5">
                {bgmTracks.map(track => (
                  <button
                    key={track.id}
                    onClick={() => handleChooseTrack(track.src)}
                    className={`w-full rounded border px-3 py-2 text-left text-xs font-mono transition-colors ${
                      currentTrack === track.src
                        ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200'
                        : 'border-cyan-400/25 bg-slate-900/60 text-cyan-100 hover:border-cyan-300/70 hover:bg-cyan-500/15'
                    }`}
                  >
                    {track.name}
                  </button>
                ))}
              </div>
              <audio ref={audioRef} className="mt-3 w-full" src={currentTrack} controls loop />
            </div>,
            document.body,
          )
        : null}
    </>
  );
};

export default Header;
