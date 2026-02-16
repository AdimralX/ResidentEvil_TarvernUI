import React from 'react';
import { MOCK_NEWS } from '../constants.ts';

const NewsView: React.FC = () => {
  return (
    <div className="py-6 px-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-tech font-bold text-white mb-6 flex items-center">GLOBAL NEWS FEED</h1>

      <div className="space-y-6">
        {MOCK_NEWS.map((news) => (
          <div
            key={news.id}
            className="bg-gray-900/40 border border-gray-700 hover:border-gray-500 transition-colors backdrop-blur-md relative overflow-hidden group"
          >
            {news.severity === 'critical' && (
              <div className="absolute top-0 right-0 p-1">
                <span className="text-[10px] font-mono text-red-600">ALERT</span>
              </div>
            )}

            <div className="p-4">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-xs font-mono text-umbrella-blue bg-blue-900/20 px-1 py-0.5 rounded">{news.date}</span>
                <span className="text-xs font-mono text-gray-500 uppercase">{news.location}</span>
              </div>
              <h2 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-umbrella-blue transition-colors">
                {news.headline}
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed font-sans">{news.content}</p>
            </div>

            <div className="h-0.5 bg-gradient-to-r from-transparent via-gray-700 to-transparent w-full opacity-50"></div>
          </div>
        ))}

        <div className="text-center py-8">
          <span className="inline-block animate-pulse text-gray-600 font-mono text-sm">CONNECTING TO SATELLITE...</span>
        </div>
      </div>
    </div>
  );
};

export default NewsView;
