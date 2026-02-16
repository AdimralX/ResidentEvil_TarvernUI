import React from 'react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: ViewState.HOME, label: '主控' },
    { id: ViewState.PLAYER, label: '档案' },
    { id: ViewState.BOW_COLLECTION, label: 'B.O.W' },
    { id: ViewState.INVENTORY, label: '物品' },
    { id: ViewState.NEWS, label: '情报' },
    { id: ViewState.STORE, label: '黑市' },
  ];

  return (
    <div className="w-full bg-black/90 border-t border-gray-700 backdrop-blur-md pb-3 pt-2 px-2 md:px-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center p-2 rounded transition-all duration-300 group min-w-[60px]
              ${currentView === item.id 
                ? 'text-umbrella-blue bg-blue-900/20 shadow-[0_0_15px_rgba(14,165,233,0.3)]' 
                : 'text-gray-500 hover:text-gray-300'
              }
            `}
          >
            <div className={`h-1.5 w-8 rounded-full mb-2 ${currentView === item.id ? 'bg-umbrella-blue' : 'bg-gray-600'}`}></div>
            <span className="text-[11px] md:text-xs font-tech tracking-wider uppercase">{item.label}</span>
            <div className={`h-0.5 w-full mt-1 bg-umbrella-blue transform transition-transform origin-center duration-300 ${currentView === item.id ? 'scale-x-100' : 'scale-x-0'}`}></div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
