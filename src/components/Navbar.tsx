import React from 'react';
import { TabType } from '../types';
import { Map, QrCode, Home as HomeIcon, Gift, User } from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'map' as TabType, label: 'Map', icon: Map },
    { id: 'checkin' as TabType, label: 'Check-in', icon: QrCode },
    { id: 'home' as TabType, label: 'Home', icon: HomeIcon, isMain: true },
    { id: 'rewards' as TabType, label: 'Rewards', icon: Gift },
    { id: 'profile' as TabType, label: 'Profile', icon: User },
  ];

  return (
    <nav aria-label="Main Navigation" className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-lg shadow-slate-900/5 pb-safe">
      <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-around relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.isMain) {
            // Raised Center Home Tab
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className="relative -top-5 flex flex-col items-center group focus:outline-none"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-[#2E3F6E] text-[#F4D35E] ring-4 ring-[#F4D35E]/40 scale-105 shadow-[#2E3F6E]/40'
                      : 'bg-[#2E3F6E] text-white hover:bg-[#1E2B4D] shadow-slate-400/30'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <span
                  className={`mt-1 text-[11px] font-semibold transition-colors ${
                    isActive ? 'text-[#2E3F6E] font-bold' : 'text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 min-w-[56px] ${
                isActive
                  ? 'text-[#2E3F6E]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F4D35E]" />
                )}
              </div>
              <span className={`text-[11px] mt-1 font-medium ${isActive ? 'font-bold text-[#2E3F6E]' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
