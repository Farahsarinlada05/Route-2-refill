import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reward, User, Redemption } from '../types';
import { Gift, Star, Clock, CheckCircle2, AlertCircle, X, QrCode, Sparkles, Filter, ChevronRight, BookmarkCheck } from 'lucide-react';

interface RewardsTabProps {
  user: User;
  rewards: Reward[];
  redemptions: Redemption[];
  onRedeemReward: (reward: Reward) => void;
  initialFilter?: string;
}

export const RewardsTab: React.FC<RewardsTabProps> = ({
  user,
  rewards,
  redemptions,
  onRedeemReward,
  initialFilter,
}) => {
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'expiring' | 'claimed'>(
    initialFilter === 'expiring' ? 'expiring' : 'all'
  );
  const [selectedRewardToRedeem, setSelectedRewardToRedeem] = useState<Reward | null>(null);
  const [redemptionSuccess, setRedemptionSuccess] = useState<Redemption | null>(null);

  const filteredRewards = rewards.filter((r) => {
    if (activeTabFilter === 'expiring') return r.isExpiringSoon;
    return true;
  });

  const handleConfirmRedeem = () => {
    if (!selectedRewardToRedeem) return;
    const newRedemptionCode = `R2R-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const newRedemption: Redemption = {
      id: `red_${Date.now()}`,
      userId: user.id,
      rewardId: selectedRewardToRedeem.id,
      rewardName: selectedRewardToRedeem.name,
      rewardImage: selectedRewardToRedeem.imageUrl,
      pointsUsed: selectedRewardToRedeem.pointsRequired,
      redeemedAt: 'เมื่อสักครู่นี้',
      status: 'active',
      redemptionCode: newRedemptionCode,
    };

    onRedeemReward(selectedRewardToRedeem);
    setSelectedRewardToRedeem(null);
    setRedemptionSuccess(newRedemption);
  };

  return (
    <div className="pb-28 pt-3 px-4 space-y-5 max-w-md mx-auto">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#2E3F6E]">Rewards</h1>
          <p className="text-[11px] text-slate-400"> Plastic-Saved Points & Redemptions</p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E3F6E] text-[#F4D35E] text-xs font-black shadow-sm">
          <Star className="w-3.5 h-3.5 fill-[#F4D35E]" />
          <span>{user.totalPoints} แต้ม</span>
        </div>
      </div>

      {/* Point Bar Card: Vertical Points Meter + Tier Summary */}
      <div className="bg-[#2E3F6E] rounded-3xl p-5 text-white shadow-xl shadow-[#2E3F6E]/20 flex items-center justify-between gap-4">
        {/* Left Side: Large Points Count */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#F4D35E] shrink-0 border border-white/10">
            <Gift className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-1 text-[#F4D35E]">
              <Star className="w-4 h-4 fill-[#F4D35E]" />
              <span className="text-2xl font-black">{user.totalPoints}</span>
            </div>
            <p className="text-xs text-slate-300 font-medium">{user.tier}</p>
          </div>
        </div>

        {/* Right Side: Tier Status Bar */}
        <div className="text-right border-l border-white/15 pl-4 shrink-0">
          <span className="text-[10px] text-slate-300 block">ระดับสมาชิกถัดไป</span>
          <span className="text-xs font-bold text-amber-300">Tier 3 (Eco Master)</span>
          <p className="text-[10px] text-slate-400 mt-0.5">อีก {600 - user.totalPoints} แต้ม</p>
        </div>
      </div>

      {/* Filter Tabs Header: ทั้งหมด / ใกล้หมดอายุ / แลกแล้ว */}
      <div className="flex rounded-2xl bg-slate-200/80 p-1 text-xs font-bold text-slate-600">
        <button
          onClick={() => setActiveTabFilter('all')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTabFilter === 'all'
              ? 'bg-white text-[#2E3F6E] shadow-sm'
              : 'hover:text-[#2E3F6E]'
          }`}
        >
          ทั้งหมด ({rewards.length})
        </button>
        <button
          onClick={() => setActiveTabFilter('expiring')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTabFilter === 'expiring'
              ? 'bg-white text-rose-600 shadow-sm'
              : 'hover:text-rose-600'
          }`}
        >
          ใกล้หมดอายุ 🔥
        </button>
        <button
          onClick={() => setActiveTabFilter('claimed')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            activeTabFilter === 'claimed'
              ? 'bg-white text-[#2E3F6E] shadow-sm'
              : 'hover:text-[#2E3F6E]'
          }`}
        >
          แลกแล้ว ({redemptions.length})
        </button>
      </div>

      {/* Content Grid */}
      {activeTabFilter === 'claimed' ? (
        /* Redemptions Claimed List */
        <div className="space-y-3">
          {redemptions.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center text-slate-400 border border-slate-200">
              <BookmarkCheck className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-xs font-bold text-slate-600">คุณยังไม่มีรายการของรางวัลที่แลกไว้</p>
              <p className="text-[11px] text-slate-400 mt-0.5">สะสมแต้มจากการเติมน้ำเพื่อแลกรับของรางวัลชิ้นแรกกันเลย</p>
            </div>
          ) : (
            redemptions.map((red) => (
              <div
                key={red.id}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={red.rewardImage}
                    alt={red.rewardName}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold mb-1">
                      พร้อมใช้งานที่ร้าน
                    </span>
                    <h3 className="text-xs font-bold text-[#2E3F6E] truncate">{red.rewardName}</h3>
                    <p className="text-[10px] text-slate-400">แลกเมื่อ: {red.redeemedAt}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 block">รหัสสำหรับยื่นให้พนักงาน:</span>
                    <span className="text-xs font-mono font-bold text-[#2E3F6E]">{red.redemptionCode}</span>
                  </div>
                  <button
                    onClick={() => setRedemptionSuccess(red)}
                    className="px-3 py-1.5 rounded-lg bg-[#2E3F6E] text-white text-[11px] font-bold shadow-xs hover:bg-[#1E2B4D]"
                  >
                    ดู QR Code
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* 2-Column Rewards Grid */
        <div className="grid grid-cols-2 gap-3">
          {filteredRewards.map((reward) => {
            const hasEnoughPoints = user.totalPoints >= reward.pointsRequired;

            return (
              <motion.div
                key={reward.id}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3 flex flex-col justify-between overflow-hidden relative group"
              >
                {reward.isExpiringSoon && (
                  <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md text-[9px] font-black bg-rose-500 text-white shadow-sm">
                    ใกล้หมดอายุ
                  </span>
                )}

                <div>
                  <div className="h-28 w-full bg-slate-100 rounded-xl overflow-hidden mb-2.5 relative">
                    <img
                      src={reward.imageUrl}
                      alt={reward.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-1 right-1 px-2 py-0.5 rounded-md bg-black/60 text-white text-[9px] font-medium backdrop-blur-xs">
                      เหลือ {reward.stockRemaining} ชิ้น
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-[#2E3F6E] line-clamp-2 leading-snug">
                    {reward.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">{reward.description}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">คะแนนที่ใช้</span>
                    <span className="text-xs font-black text-amber-600 flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-amber-400" />
                      {reward.pointsRequired}
                    </span>
                  </div>

                  {/* Redeem Button with disabled state and tooltip */}
                  <div className="relative group/btn">
                    <button
                      disabled={!hasEnoughPoints}
                      onClick={() => setSelectedRewardToRedeem(reward)}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        hasEnoughPoints
                          ? 'bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white shadow-md shadow-[#2E3F6E]/10 active:scale-[0.98]'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-75'
                      }`}
                    >
                      <span>{hasEnoughPoints ? 'Redeem (แลกของ)' : 'แต้มไม่พอ'}</span>
                    </button>

                    {!hasEnoughPoints && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover/btn:block w-max bg-slate-800 text-white text-[10px] px-2.5 py-1 rounded-md shadow-md z-20">
                        คุณต้องการอีก {reward.pointsRequired - user.totalPoints} แต้ม
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      {selectedRewardToRedeem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#2E3F6E]">ยืนยันการแลกของรางวัล</h3>
              <button
                onClick={() => setSelectedRewardToRedeem(null)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <img
                src={selectedRewardToRedeem.imageUrl}
                alt={selectedRewardToRedeem.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <h4 className="text-xs font-bold text-[#2E3F6E]">{selectedRewardToRedeem.name}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{selectedRewardToRedeem.description}</p>
                <span className="inline-block text-xs font-black text-amber-600 mt-1">
                  -{selectedRewardToRedeem.pointsRequired} แต้ม
                </span>
              </div>
            </div>

            <div className="bg-amber-50/60 p-3 rounded-2xl border border-amber-200 text-xs text-amber-800 font-medium">
              แต้มคงเหลือปัจจุบัน: <span className="font-bold">{user.totalPoints}</span> <br />
              แต้มคงเหลือหลังแลก: <span className="font-bold">{user.totalPoints - selectedRewardToRedeem.pointsRequired}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setSelectedRewardToRedeem(null)}
                className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmRedeem}
                className="py-2.5 rounded-xl bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white font-bold text-xs shadow-md"
              >
                ยืนยันแลก
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Redemption Voucher / Barcode Modal */}
      {redemptionSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center space-y-4 border-2 border-[#F4D35E]"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#2E3F6E]">แลกของรางวัลสำเร็จ!</h3>
              <p className="text-xs text-slate-500 mt-0.5">{redemptionSuccess.rewardName}</p>
            </div>

            {/* Generated Claim Barcode / QR Code */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                แสดง QR / บาร์โค้ดนี้กับพนักงานที่ร้านค้า
              </span>

              {/* Barcode Graphic */}
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex flex-col items-center">
                <div className="flex gap-1 h-12 items-center my-1">
                  {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6, 4, 3, 3].map((w, i) => (
                    <div
                      key={i}
                      style={{ width: `${(w % 3) + 1}px` }}
                      className="h-full bg-slate-900"
                    />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold tracking-widest text-slate-800 mt-1">
                  {redemptionSuccess.redemptionCode}
                </span>
              </div>
            </div>

            <button
              onClick={() => setRedemptionSuccess(null)}
              className="w-full py-3 rounded-2xl bg-[#2E3F6E] text-white font-bold text-xs shadow-md hover:bg-[#1E2B4D]"
            >
              เสร็จสิ้น
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
