import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import CRTOverlay from './components/CRTOverlay';
import ChatView from './views/ChatView';
import BOWView from './views/BOWView';
import PlayerView from './views/PlayerView';
import InventoryView from './views/InventoryView';
import NewsView from './views/NewsView';
import StoreView from './views/StoreView';
import { ViewState } from './types';
import { PLAYER_INITIAL_STATUS } from './constants.ts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [readingMode, setReadingMode] = useState(false);
  const [saveListOpen, setSaveListOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [started, setStarted] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const baseWidth = 1920;
    const baseHeight = 1080;

    const updateScale = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const { clientWidth, clientHeight } = wrapper;
      if (clientWidth === 0 || clientHeight === 0) return;

      const nextScale = Math.max(0.3, Math.min(clientWidth / baseWidth, clientHeight / baseHeight));
      setScale(nextScale);
      setOffset({
        x: Math.max(0, (clientWidth - baseWidth * nextScale) / 2),
        y: Math.max(0, (clientHeight - baseHeight * nextScale) / 2),
      });
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleToggleReadingMode = () => {
    setReadingMode(value => !value);
  };

  const handleToggleSaveList = () => {
    setSaveListOpen(value => !value);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.warn('[biohazard] fullscreen unavailable:', error);
    }
  };

  const handleStartGame = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn('[biohazard] start fullscreen unavailable:', error);
    } finally {
      setStarted(true);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <ChatView
            readingMode={readingMode}
            saveListOpen={saveListOpen}
            onCloseReadingMode={() => setReadingMode(false)}
            onCloseSaveList={() => setSaveListOpen(false)}
          />
        );
      case ViewState.PLAYER:
        return <PlayerView />;
      case ViewState.BOW_COLLECTION:
        return <BOWView />;
      case ViewState.INVENTORY:
        return <InventoryView />;
      case ViewState.NEWS:
        return <NewsView />;
      case ViewState.STORE:
        return <StoreView />;
      default:
        return (
          <ChatView
            readingMode={readingMode}
            saveListOpen={saveListOpen}
            onCloseReadingMode={() => setReadingMode(false)}
            onCloseSaveList={() => setSaveListOpen(false)}
          />
        );
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative w-full h-full bg-black/95 text-gray-200 overflow-hidden font-sans selection:bg-red-500/30 selection:text-white"
    >
      <div
        className="absolute origin-top-left"
        style={{
          width: 1920,
          height: 1080,
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
        }}
      >
        <CRTOverlay />

        {started ? (
          <div className="relative z-10 flex flex-col h-full min-h-0">
            <Header
              hp={PLAYER_INITIAL_STATUS.hp}
              maxHp={PLAYER_INITIAL_STATUS.maxHp}
              status={PLAYER_INITIAL_STATUS.status}
              playerName={PLAYER_INITIAL_STATUS.name}
              readingMode={readingMode}
              saveListOpen={saveListOpen}
              fullscreen={fullscreen}
              onToggleReadingMode={handleToggleReadingMode}
              onToggleSaveList={handleToggleSaveList}
              onToggleFullscreen={handleToggleFullscreen}
            />

            <main className="relative px-0 py-1 flex-1 min-h-0">{renderView()}</main>

            <Navigation currentView={currentView} onNavigate={setCurrentView} />
          </div>
        ) : (
          <div className="relative z-10 h-full flex items-center justify-center px-12 pt-28">
            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20">
              <button
                type="button"
                onClick={handleStartGame}
                className="inline-flex items-center justify-center border border-emerald-400 bg-emerald-400/10 px-14 py-5 text-2xl font-semibold text-emerald-300 transition hover:bg-emerald-400/20 hover:text-white active:scale-95"
              >
                开始游戏
              </button>
            </div>

            <div className="w-full max-w-4xl border border-cyan-500/50 bg-black/70 backdrop-blur-sm p-16 text-center">
              <p className="text-cyan-300 tracking-[0.4em] text-sm mb-6">BIOHAZARD FRONTEND</p>
              <h1 className="text-6xl font-black text-white tracking-[0.08em] mb-6">生化危机前端</h1>
              <p className="text-xl text-slate-300 mb-12">准备接入酒馆消息楼层，点击后进入全屏运行。</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
