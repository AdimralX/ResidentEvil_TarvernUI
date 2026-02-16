import React, { useEffect, useRef, useState } from 'react';
import { loadAllAssistantMessages, loadFromLatestMessage, Option } from '../utils/messageParser';
import { MOCK_BOWS } from '../constants.ts';
import re9StateOfPlayVideo from '../assets/video/RE/RE9_ State of Play.mp4';

declare function triggerSlash(input: string): Promise<void>;

interface ChatViewProps {
  readingMode: boolean;
  saveListOpen: boolean;
  onCloseReadingMode: () => void;
  onCloseSaveList: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ readingMode, saveListOpen, onCloseReadingMode, onCloseSaveList }) => {
  const [messages, setMessages] = useState<{ id: number; sender: 'ai' | 'user'; text: string; time: string }[]>([]);
  const [options, setOptions] = useState<Option[]>([]);
  const [readingItems, setReadingItems] = useState<Array<{ id: number; text: string }>>([]);
  const [saveItems, setSaveItems] = useState<Array<{ id: number; sum: string }>>([]);
  const [inputValue, setInputValue] = useState('');
  const latestMessageRef = useRef<HTMLDivElement>(null);
  const cgEntity = MOCK_BOWS[messages.length % MOCK_BOWS.length];
  const cgVideoSrc = re9StateOfPlayVideo;

  useEffect(() => {
    const initial = loadFromLatestMessage();
    if (initial.maintext) {
      setMessages([
        {
          id: initial.messageId ?? 1,
          sender: 'ai',
          text: initial.maintext,
          time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
    if (initial.options && initial.options.length > 0) {
      setOptions(initial.options.slice(0, 4));
    }

    const timer = window.setInterval(() => {
      const latest = loadFromLatestMessage();
      if (!latest.maintext) return;
      if (latest.options && latest.options.length > 0) {
        setOptions(latest.options.slice(0, 4));
      } else {
        setOptions([]);
      }
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last && last.text === latest.maintext) {
          return prev;
        }
        return [
          ...prev,
          {
            id: latest.messageId ?? Date.now(),
            sender: 'ai',
            text: latest.maintext,
            time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
          },
        ];
      });
    }, 1500);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [messages]);

  useEffect(() => {
    if (!readingMode) return;
    const items = loadAllAssistantMessages()
      .filter(item => item.maintext)
      .map(item => ({ id: item.message_id, text: item.maintext }));
    setReadingItems(items);
  }, [readingMode]);

  useEffect(() => {
    if (!saveListOpen) return;
    const items = loadAllAssistantMessages()
      .filter(item => item.sum)
      .map(item => ({ id: item.message_id, sum: item.sum }));
    setSaveItems(items);
  }, [saveListOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: 'user' as const,
      text: inputValue,
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
  };

  const handleBranchCreate = async (messageId: number) => {
    try {
      await triggerSlash(`/branch-create ${messageId}`);
    } catch (error) {
      console.error('❌ [branch-create] 调用失败:', error);
    }
  };

  return (
    <div className="relative h-full">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,6px_100%] pointer-events-none"></div>

      <div className="maintext-panel-fixed">
        <div className="h-full grid grid-cols-1 xl:grid-cols-2 gap-3">
          <div className="message-scroll space-y-4 overflow-y-auto pr-1">
            {messages.length === 0 && (
              <div className="text-sm text-gray-500 font-mono">等待最新楼层的 {'<maintext>'}...</div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={msg.id}
                ref={idx === messages.length - 1 ? latestMessageRef : null}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} w-full`}
              >
                <div
                  className={`relative w-full p-5 rounded-sm border backdrop-blur-md shadow-[0_0_12px_rgba(0,0,0,0.55)]
                    ${msg.sender === 'user'
                      ? 'bg-blue-900/20 border-blue-500/30 text-blue-50 rounded-tr-none'
                      : 'bg-green-900/10 border-green-500/30 text-green-50 rounded-tl-none'
                    }
                  `}
                >
                  <div className="flex items-center gap-2 mb-2 opacity-60 text-[10px] font-mono border-b border-white/10 pb-1">
                    <span className="uppercase">{msg.sender === 'user' ? 'LEON.S.KENNEDY' : 'SYSTEM.AI'}</span>
                    <span className="ml-auto">{msg.time}</span>
                  </div>
                  <p className="whitespace-pre-line text-base sm:text-lg font-sans leading-relaxed">{msg.text}</p>
                  {msg.sender === 'ai' && (
                    <span className="absolute bottom-2 right-2 text-[9px] font-mono text-green-400/60">SYNC</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden xl:flex h-full flex-col border border-cyan-500/25 rounded-md bg-slate-950/70 overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.15)]">
            <div className="px-3 py-2 border-b border-cyan-500/20 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-cyan-200">CG MONITOR</span>
              <span className="text-[10px] font-mono text-cyan-400/80">{cgEntity.id}</span>
            </div>
            <div className="relative flex-1 min-h-0">
              <img src={cgEntity.image} alt={cgEntity.name} className="w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),rgba(0,0,0,0.65))]"></div>
              <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none"></div>
              <div className="absolute left-3 right-3 bottom-3 border border-cyan-400/30 bg-black/60 backdrop-blur-sm p-3">
                <div className="text-xs font-mono text-cyan-300 mb-1">{cgEntity.name}</div>
                <div className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">{cgEntity.description}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="options-panel-fixed">
        <div className="h-full grid grid-cols-1 xl:grid-cols-2 gap-3">
          <div className="border border-emerald-400/25 rounded-md bg-black/65 backdrop-blur-md p-3 overflow-y-auto">
            <div className="mb-3 flex items-center gap-2 text-[11px] font-mono text-emerald-300 tracking-widest">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"></div>
              <span>OPTIONS</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"></div>
            </div>
            <div className="flex flex-col gap-2">
              {(options.length > 0 ? options.slice(0, 4) : [{ id: '-', text: '等待最新<option>...' }]).map((opt, idx) => (
                <button
                  key={`${opt.id}-${idx}`}
                  onClick={() => options.length > 0 && setInputValue(opt.text)}
                  className="group relative overflow-hidden rounded-md border border-emerald-400/35 bg-gradient-to-r from-emerald-900/25 via-black/70 to-black/70 px-4 py-3 text-left text-sm text-emerald-100 shadow-[0_0_18px_rgba(16,185,129,0.16)] transition-all duration-300 hover:border-emerald-400/70 hover:shadow-[0_0_24px_rgba(16,185,129,0.32)]"
                  disabled={options.length === 0}
                >
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute -left-10 top-0 h-full w-24 -skew-x-12 bg-emerald-400/20 blur-sm"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(16,185,129,0.12),transparent)] animate-pulse"></div>
                  </div>
                  <div className="relative z-10 flex items-start gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-400/50 bg-emerald-500/10 text-xs font-bold text-emerald-200">
                      {opt.id || String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden xl:flex flex-col border border-cyan-400/25 rounded-md bg-black/65 backdrop-blur-md overflow-hidden">
            <div className="px-3 py-2 border-b border-cyan-400/20 text-[11px] font-mono tracking-widest text-cyan-200">
              VIDEO FEED
            </div>
            <div className="relative flex-1 min-h-0 bg-black">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                controls
                poster={cgEntity.image}
              >
                <source src={cgVideoSrc} type="video/mp4" />
              </video>
              <div className="absolute bottom-2 right-2 border border-cyan-400/35 bg-black/60 px-2 py-1 text-[10px] font-mono text-cyan-200">
                LIVE / CG
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="input-panel-fixed">
        <div className="bg-black/80 backdrop-blur-xl border border-gray-600 p-3 flex items-center gap-2 rounded-lg shadow-2xl ring-1 ring-white/10">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="自定义输入..."
            className="flex-1 bg-transparent border-none text-white px-3 py-2 focus:ring-0 focus:outline-none font-mono placeholder-gray-500 text-base"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 bg-umbrella-blue/20 text-umbrella-blue border border-umbrella-blue/50 rounded hover:bg-umbrella-blue/40 transition-colors font-mono text-sm"
          >
            SEND
          </button>
        </div>
      </div>

      {readingMode && (
        <div className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm">
          <div className="absolute inset-0 p-4 flex items-center justify-center">
            <div className="w-full max-w-5xl h-full max-h-[85%] bg-black/85 border border-emerald-400/30 rounded-lg shadow-[0_0_30px_rgba(16,185,129,0.2)] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-emerald-400/20">
                <span className="text-xs font-mono tracking-widest text-emerald-200">阅读模式 · 按楼层</span>
                <button onClick={onCloseReadingMode} className="text-xs font-mono text-gray-400 hover:text-gray-200">
                  关闭
                </button>
              </div>
              <div className="flex-1 overflow-y-auto message-scroll p-4 space-y-4">
                {readingItems.length === 0 && (
                  <div className="text-sm text-gray-500 font-mono">暂无 {'<maintext>'} 内容</div>
                )}
                {readingItems.map((item, index) => (
                  <div key={item.id} className="border border-emerald-400/20 rounded-md p-3 bg-emerald-900/10">
                    <div className="text-[10px] font-mono text-emerald-300 mb-2">楼层 {index + 1} · ID {item.id}</div>
                    <div className="text-sm text-emerald-50 whitespace-pre-line">{item.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {saveListOpen && (
        <div className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm">
          <div className="absolute inset-0 p-4 flex items-center justify-center">
            <div className="w-full max-w-4xl h-full max-h-[80%] bg-black/85 border border-emerald-400/30 rounded-lg shadow-[0_0_30px_rgba(16,185,129,0.2)] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-emerald-400/20">
                <span className="text-xs font-mono tracking-widest text-emerald-200">读档 · {'<sum>'} 列表</span>
                <button onClick={onCloseSaveList} className="text-xs font-mono text-gray-400 hover:text-gray-200">
                  关闭
                </button>
              </div>
              <div className="flex-1 overflow-y-auto message-scroll p-3 space-y-2">
                {saveItems.length === 0 && (
                  <div className="text-sm text-gray-500 font-mono">暂无 {'<sum>'} 内容</div>
                )}
                {saveItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => handleBranchCreate(item.id)}
                    className="w-full text-left border border-emerald-400/20 rounded-md p-3 bg-emerald-900/10 hover:bg-emerald-900/20 transition-colors"
                  >
                    <div className="text-[10px] font-mono text-emerald-300 mb-1">楼层 {index + 1} · ID {item.id}</div>
                    <div className="text-sm text-emerald-50 whitespace-pre-line">{item.sum}</div>
                    <div className="text-[10px] font-mono text-emerald-400 mt-2">点击创建分支</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatView;

