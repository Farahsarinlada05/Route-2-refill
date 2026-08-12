import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefillPoint, RefillCategory } from '../types';
import { Search, MapPin, Coffee, Droplet, Store, Filter, ChevronDown, CheckCircle2, Navigation, Star, Info, ArrowLeft } from 'lucide-react';

interface MapTabProps {
  refillPoints: RefillPoint[];
  onSelectShop: (shop: RefillPoint) => void;
  initialFilter?: string;
  onBackToHome?: () => void;
}

export const MapTab: React.FC<MapTabProps> = ({
  refillPoints,
  onSelectShop,
  initialFilter,
  onBackToHome,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialFilter === 'quick_walk' ? 'all' : 'all'
  );
  const [distanceMax, setDistanceMax] = useState<number>(
    initialFilter === 'quick_walk' ? 300 : 1000
  );
  const [activePinShop, setActivePinShop] = useState<RefillPoint | null>(
    refillPoints[0] || null
  );
  const [openFilterMenu, setOpenFilterMenu] = useState(false);
  const [todayFilter, setTodayFilter] = useState('all');

  // Filter logic
  const filteredPoints = refillPoints.filter((shop) => {
    const matchesSearch =
      shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || shop.category === selectedCategory;
    const matchesDistance = shop.distanceMeters <= distanceMax;

    return matchesSearch && matchesCategory && matchesDistance;
  });

  const getCategoryIcon = (category: RefillCategory) => {
    switch (category) {
      case 'cafe':
        return <Coffee className="w-4 h-4 text-amber-700" />;
      case 'public':
        return <Droplet className="w-4 h-4 text-blue-700" />;
      case 'convenience':
        return <Store className="w-4 h-4 text-emerald-700" />;
      default:
        return <MapPin className="w-4 h-4 text-[#2E3F6E]" />;
    }
  };

  const getCategoryBg = (category: RefillCategory) => {
    switch (category) {
      case 'cafe':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'public':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'convenience':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
  };

  return (
    <div className="pb-28 pt-3 px-4 space-y-4 max-w-md mx-auto">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onBackToHome && (
            <button
              onClick={onBackToHome}
              className="p-2 rounded-xl bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <h1 className="text-xl font-bold text-[#2E3F6E]">Map</h1>
            <p className="text-[11px] text-slate-400">Route to refill point</p>
          </div>
        </div>

        {/* Floating Filter Button */}
        <button
          onClick={() => setOpenFilterMenu(!openFilterMenu)}
          className="px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-[#2E3F6E] flex items-center gap-1.5 hover:bg-slate-50 transition-all"
        >
          <Filter className="w-3.5 h-3.5 text-amber-500" />
          <span>กรองผลลัพธ์</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="ค้นหาสถานที่ / ร้านกาแฟ / จุดเติมน้ำ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-white border border-slate-200/80 shadow-sm focus:outline-none focus:border-[#2E3F6E] focus:ring-2 focus:ring-[#2E3F6E]/10 transition-all"
        />
      </div>

      {/* Expanded Filter Panel */}
      <AnimatePresence>
        {openFilterMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-md space-y-3 overflow-hidden text-xs"
          >
            <div>
              <span className="font-bold text-slate-600 block mb-1.5">ประเภทจุดบริการ:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'ทั้งหมด' },
                  { id: 'cafe', label: 'ร้านกาแฟ' },
                  { id: 'public', label: 'จุดน้ำสาธารณะ' },
                  { id: 'convenience', label: 'ร้านสะดวกซื้อ' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-[#2E3F6E] text-white font-bold'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-slate-600">ระยะทางไม่เกิน:</span>
                <span className="font-bold text-amber-600">{distanceMax} เมตร</span>
              </div>
              <input
                type="range"
                min="100"
                max="1500"
                step="50"
                value={distanceMax}
                onChange={(e) => setDistanceMax(Number(e.target.value))}
                className="w-full accent-[#2E3F6E]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Map Visual Stage */}
      <div className="relative w-full h-64 rounded-3xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
        {/* Map Canvas Background (Simulated Vector Map) */}
        <div className="absolute inset-0 bg-[#e5e9f0] opacity-90">
          {/* Simulated Grid Road Lines */}
          <svg className="w-full h-full opacity-30 stroke-slate-400 stroke-2" width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M 0 80 Q 150 120 380 90" fill="none" stroke="#CBD5E1" strokeWidth="12" />
            <path d="M 120 0 Q 140 180 180 300" fill="none" stroke="#CBD5E1" strokeWidth="10" />
            <path d="M 280 0 L 260 300" fill="none" stroke="#94A3B8" strokeWidth="8" />
          </svg>
        </div>

        {/* User Current Location Dot with Blue Pulse Animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div className="w-7 h-7 rounded-full bg-blue-500/30 animate-ping absolute" />
            <div className="w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-md z-10" />
          </div>
          <span className="text-[9px] font-extrabold bg-[#2E3F6E] text-white px-2 py-0.5 rounded-full mt-1 shadow-sm opacity-90">
            คุณอยู่ที่นี่
          </span>
        </div>

        {/* Interactive Shop Pins */}
        {filteredPoints.map((shop, index) => {
          // Offsets for demo vector positioning
          const positions = [
            { top: '25%', left: '30%' },
            { top: '65%', left: '22%' },
            { top: '35%', left: '72%' },
            { top: '75%', left: '68%' },
            { top: '15%', left: '60%' },
            { top: '50%', left: '80%' },
          ];
          const pos = positions[index % positions.length];
          const isSelected = activePinShop?.id === shop.id;

          return (
            <button
              key={shop.id}
              onClick={() => setActivePinShop(shop)}
              style={{ top: pos.top, left: pos.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 z-30 ${
                isSelected ? 'scale-125 z-40' : 'hover:scale-110'
              }`}
            >
              <div
                className={`p-2 rounded-full border-2 shadow-md flex items-center justify-center ${
                  isSelected
                    ? 'bg-rose-500 text-white border-white ring-4 ring-rose-400/30'
                    : 'bg-[#2E3F6E] text-[#F4D35E] border-white'
                }`}
              >
                <MapPin className="w-4 h-4 fill-current" />
              </div>
            </button>
          );
        })}

        {/* Pin Popup Card on Map */}
        <AnimatePresence>
          {activePinShop && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200 z-40 flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                <img
                  src={activePinShop.imageUrl}
                  alt={activePinShop.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-[#2E3F6E] truncate">{activePinShop.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-slate-500 font-medium">
                      เดิน {activePinShop.walkTimeMin} นาที ({activePinShop.distanceMeters} ม.)
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold">
                      Filter OK
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectShop(activePinShop)}
                className="shrink-0 px-3 py-2 rounded-xl bg-[#2E3F6E] text-white text-xs font-bold shadow-sm hover:bg-[#1E2B4D] transition-colors"
              >
                ดูรายละเอียด
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* "Near Me" Scrollable List Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#2E3F6E]">Near Me ({filteredPoints.length})</h2>
            <p className="text-[11px] text-slate-400">เรียงตามระยะทางจากตำแหน่งของคุณ</p>
          </div>

          {/* Today Filter Dropdown */}
          <div className="relative">
            <select
              value={todayFilter}
              onChange={(e) => setTodayFilter(e.target.value)}
              className="text-xs font-bold text-[#2E3F6E] bg-slate-100 hover:bg-slate-200 py-1 px-3 pr-7 rounded-full appearance-none border-none focus:outline-none cursor-pointer"
            >
              <option value="all">Today (ทั้งหมด)</option>
              <option value="open_now">เปิดทำการอยู่</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-2 pointer-events-none" />
          </div>
        </div>

        {/* List Items */}
        <div className="space-y-2.5">
          {filteredPoints.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center text-slate-400 text-xs">
              ไม่พบจุดเติมน้ำในระยะที่ค้นหา ลองปรับตัวกรองระยะทางใหม่
            </div>
          ) : (
            filteredPoints.map((shop) => (
              <motion.div
                key={shop.id}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  setActivePinShop(shop);
                  onSelectShop(shop);
                }}
                className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm hover:border-[#2E3F6E]/40 transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Category Circle Icon */}
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${getCategoryBg(
                      shop.category
                    )}`}
                  >
                    {getCategoryIcon(shop.category)}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold text-[#2E3F6E] truncate">{shop.name}</h3>
                      <span className="shrink-0 flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>Filter OK</span>
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 mt-0.5">
                      ระยะทาง: <span className="font-bold text-slate-700">{shop.distanceMeters} ม.</span> • {shop.openHours}
                    </p>
                  </div>
                </div>

                <div className="p-2 text-slate-300 hover:text-[#2E3F6E]">
                  <Navigation className="w-4 h-4 fill-current" />
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
