import React from 'react';

const StoreView: React.FC = () => {
  return (
    <div className="py-6 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl bg-black/60 border border-purple-900/50 p-8 rounded-lg relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-blue-600"></div>

        <h1 className="text-3xl font-tech font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2 flex items-center justify-center">
          THE MERCHANT
        </h1>
        <p className="text-center text-gray-400 font-mono text-sm mb-8">"Welcome... What're ya buyin'?"</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-50 pointer-events-none">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-900/50 border border-gray-800 p-4 flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-800 rounded-full mb-2"></div>
              <div className="h-4 w-24 bg-gray-800 rounded mb-2"></div>
              <div className="h-3 w-12 bg-gray-800 rounded"></div>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-10">
          <div className="w-16 h-16 border border-gray-700 rounded-full mb-4 flex items-center justify-center">
            <span className="text-xs font-mono text-gray-500">LOCK</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">ACCESS DENIED</h2>
          <p className="text-gray-400 font-mono text-sm">Merchant is currently unavailable in this sector.</p>
          <button className="mt-6 px-6 py-2 border border-purple-500 text-purple-400 hover:bg-purple-900/20 font-mono text-xs transition-all uppercase tracking-widest">
            Request Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreView;
