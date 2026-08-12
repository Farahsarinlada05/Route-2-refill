import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, RefillPoint, TabType, AppNotification } from '../types';
import { Droplet, Bell, Search, Coffee, Sparkles, Navigation, ArrowRight, CheckCircle2, ChevronRight, Leaf } from 'lucide-react';

interface HomeTabProps {
  user: User;
  onToggleNotification: (enabled: boolean) => void;
  unreadNotifCount: number;
  onOpenNotifications: () => void;
  onSelectShop: (shop: RefillPoint) => void;
  refillPoints: RefillPoint[];
  onNavigateTab: (tab: TabType, filterType?: string) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  user,
  onToggleNotification,
  unreadNotifCount,
  onOpenNotifications,
  onSelectShop,
  refillPoints,
  onNavigateTab,
}) => {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  // Calculate monthly progress %
  const progressPercent = Math.min(
    100,
    Math.round((user.monthlyBottlesSaved / user.monthlyTargetBottles) * 100)
  );

  return (
    <div className="pb-28 pt-4 px-4 space-y-5 max-w-md mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        {/* App Logo & Name */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#2E3F6E] flex items-center justify-center text-white shadow-md shadow-[#2E3F6E]/20">
            <Droplet className="w-6 h-6 fill-[#F4D35E] stroke-[#2E3F6E] stroke-2" />
          </div>
          <div>
            <span className="text-base font-extrabold text-[#2E3F6E] tracking-tight block leading-tight">
              Route2<span className="text-amber-500">Refill</span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium">Eco Hydration Hub</span>
          </div>
        </div>

        {/* Top Right Controls: Toggle Hydration Switch + Bell Icon */}
        <div className="flex items-center gap-3">
          {/* Hydration Reminder Switch */}
          <label className="flex items-center gap-1.5 bg-white p-1.5 pl-2.5 rounded-full border border-slate-200/80 shadow-sm cursor-pointer select-none">
            <span className="text-[10px] font-bold text-slate-600">เตือนเติมน้ำ</span>
            <input
              type="checkbox"
              checked={user.notificationEnabled}
              onChange={(e) => onToggleNotification(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-8 h-4.5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-emerald-500 relative" />
          </label>

          {/* Bell Icon with Badge */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:text-[#2E3F6E] hover:border-[#2E3F6E]/40 transition-all"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-bounce">
                {unreadNotifCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Greeting Banner */}
      <div>
        <h1 className="text-2xl font-black text-[#2E3F6E] tracking-tight">
          {greeting}, <span className="text-amber-600">{user.name.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          วันนี้คุณช่วยลดการใช้พลาสติกไปแล้ว <span className="font-bold text-emerald-600">{user.monthlyBottlesSaved} ขวด</span>
        </p>
      </div>

      {/* Plastic-Saved Points Card (Navy Blue #2E3F6E Background) */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-[#2E3F6E] p-5 text-white shadow-xl shadow-[#2E3F6E]/20"
      >
        {/* Background Subtle Leaf Deco */}
        <div className="absolute -right-6 -bottom-6 text-white/5 pointer-events-none">
          <Leaf className="w-40 h-40" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F4D35E]">
                Plastic-Saved Points
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/10 font-medium text-emerald-300">
                {user.tier}
              </span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-[#F4D35E]">{user.totalPoints}</span>
              <span className="text-xs text-slate-300 ml-1">แต้ม</span>
            </div>
          </div>

          {/* Progress Bar in Mustard Yellow (#F4D35E) */}
          <div>
            <div className="flex justify-between text-xs mb-1.5 font-medium">
              <span className="text-slate-200">เป้าหมายประจำเดือนนี้</span>
              <span className="text-[#F4D35E] font-bold">
                {user.monthlyBottlesSaved}/{user.monthlyTargetBottles} ขวด ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-[#F4D35E] rounded-full shadow-sm"
              />
            </div>
          </div>

          {/* 10 Bottle Icons Row (Green = achieved, Gray = remaining) */}
          <div className="pt-2 border-t border-white/10">
            <div className="text-[11px] text-slate-300 mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#F4D35E]" />
              <span>ความคืบหน้าโควตาลดขวดพลาสติก (10 ขวด/เป้าหมาย):</span>
            </div>
            <div className="grid grid-cols-10 gap-1.5 items-center justify-items-center">
              {[...Array(user.monthlyTargetBottles)].map((_, idx) => {
                const isAchieved = idx < user.monthlyBottlesSaved;
                return (
                  <div
                    key={idx}
                    title={`ขวดที่ ${idx + 1}: ${isAchieved ? 'สำเร็จแล้ว' : 'ยังเหลือ'}`}
                    className={`p-1 rounded-lg flex items-center justify-center transition-all ${
                      isAchieved
                        ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/50 scale-105'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    <Droplet className="w-3.5 h-3.5 fill-current" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2-Column Pair Quick Action Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Card 1: Nearby Refill Points (3-5 min walk) */}
        <button
          onClick={() => onNavigateTab('map', 'quick_walk')}
          className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-[#2E3F6E]/40 text-left transition-all group flex flex-col justify-between h-36"
        >
          <div>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2E3F6E] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Navigation className="w-5 h-5 fill-[#2E3F6E]" />
            </div>
            <h3 className="text-xs font-bold text-[#2E3F6E] leading-snug">
              จุดเติมน้ำใกล้เคียง <br />
              <span className="text-emerald-600 font-semibold">(เดิน 3-5 นาที)</span>
            </h3>
          </div>

          <div className="flex items-center justify-between w-full mt-2 pt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold text-slate-400">ค้นหาจุดรีฟิล</span>
            <div className="w-7 h-7 rounded-full bg-[#F4D35E] text-[#2E3F6E] flex items-center justify-center shadow-sm group-hover:bg-amber-400">
              <Search className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>

        {/* Card 2: Rewards Expiring Soon */}
        <button
          onClick={() => onNavigateTab('rewards', 'expiring')}
          className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-amber-400/60 text-left transition-all group flex flex-col justify-between h-36"
        >
          <div>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-xs font-bold text-[#2E3F6E] leading-snug">
              ของรางวัล <br />
              <span className="text-rose-600 font-semibold">ใกล้หมดอายุ!</span>
            </h3>
          </div>

          <div className="flex items-center justify-between w-full mt-2 pt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold text-slate-400">ดูรายการที่แลกได้</span>
            <div className="w-7 h-7 rounded-full bg-[#F4D35E] text-[#2E3F6E] flex items-center justify-center shadow-sm group-hover:bg-amber-400">
              <Search className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>
      </div>

      {/* "Recommended for you" Horizontal Scroll Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#2E3F6E]">Recommended for you</h2>
            <p className="text-[11px] text-slate-400">ร้านค้ารีฟิลและจุดเติมน้ำแนะนำใกล้คุณ</p>
          </div>
          <button
            onClick={() => onNavigateTab('map')}
            className="text-xs font-bold text-[#2E3F6E] hover:text-amber-600 flex items-center gap-0.5"
          >
            <span>ดูทั้งหมด</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Scroll Card List */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4">
          {refillPoints.map((shop) => (
            <motion.div
              key={shop.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectShop(shop)}
              className="shrink-0 w-48 rounded-2xl bg-white border border-slate-200/80 shadow-sm p-3.5 cursor-pointer hover:border-[#2E3F6E]/40 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Circle Icon with Pastel Background */}
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      shop.category === 'cafe'
                        ? 'bg-amber-100 text-amber-800'
                        : shop.category === 'public'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {shop.category === 'cafe' ? (
                      <Coffee className="w-5 h-5" />
                    ) : shop.category === 'public' ? (
                      <Droplet className="w-5 h-5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Filter OK
                  </span>
                </div>

                {/* Shop Name */}
                <h3 className="text-xs font-bold text-[#2E3F6E] truncate">{shop.name}</h3>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{shop.address}</p>
              </div>

              {/* Estimated Walk Time */}
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-500">เวลาเดินถึง</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                  {shop.walkTimeMin} นาที ({shop.distanceMeters} ม.)
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
