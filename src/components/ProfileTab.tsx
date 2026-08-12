import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Redemption } from '../types';
import { Edit3, Star, Droplets, CheckCircle2, ChevronRight, Settings, Globe, Info, HelpCircle, LogOut, ShieldCheck, X, Camera } from 'lucide-react';

interface ProfileTabProps {
  user: User;
  redemptions: Redemption[];
  onUpdateUser: (updatedUser: Partial<User>) => void;
  onLogout: () => void;
  onNavigateToRewardsClaimed: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  user,
  redemptions,
  onUpdateUser,
  onLogout,
  onNavigateToRewardsClaimed,
}) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ name: editName, email: editEmail });
    setShowEditModal(false);
  };

  const handleToggleLanguage = () => {
    const nextLang = user.language === 'th' ? 'en' : 'th';
    onUpdateUser({ language: nextLang });
  };

  return (
    <div className="pb-28 pt-3 px-4 space-y-5 max-w-md mx-auto">
      {/* Top Header & Avatar Profile Card */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#2E3F6E] shadow-sm"
            />
            <button
              onClick={() => setShowEditModal(true)}
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#F4D35E] text-[#2E3F6E] flex items-center justify-center shadow-xs border border-white"
            >
              <Edit3 className="w-3 h-3" />
            </button>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#2E3F6E]">{user.name}</h2>
            <p className="text-xs text-slate-400">{user.email}</p>
            <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full mt-1">
              {user.tier}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowEditModal(true)}
          className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
        >
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      {/* 3 Horizontal Stats Cards: Total Points / Total Bottles Saved / Total Check-ins */}
      <div className="grid grid-cols-3 gap-2.5">
        {/* Card 1: Total Points */}
        <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-1">
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <span className="text-base font-black text-[#2E3F6E] block">{user.totalPoints}</span>
          <span className="text-[10px] text-slate-400 font-medium">แต้มสะสมทั้งหมด</span>
        </div>

        {/* Card 2: Total Bottles Saved */}
        <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-1">
            <Droplets className="w-4 h-4 fill-blue-500" />
          </div>
          <span className="text-base font-black text-[#2E3F6E] block">{user.totalBottlesSaved}</span>
          <span className="text-[10px] text-slate-400 font-medium">ขวดพลาสติกลดได้</span>
        </div>

        {/* Card 3: Total Check-ins */}
        <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-1">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-base font-black text-[#2E3F6E] block">{redemptions.length + 4}</span>
          <span className="text-[10px] text-slate-400 font-medium">จำนวนครั้งเช็คอิน</span>
        </div>
      </div>

      {/* Menu List Options */}
      <div className="bg-white rounded-3xl p-2 border border-slate-200/80 shadow-sm divide-y divide-slate-100">
        {/* Option 1: Edit Profile */}
        <button
          onClick={() => setShowEditModal(true)}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 rounded-2xl transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
              <Edit3 className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">แก้ไขโปรไฟล์</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* Option 2: Redemption History */}
        <button
          onClick={onNavigateToRewardsClaimed}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 rounded-2xl transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <Star className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">ประวัติการแลกของรางวัล</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-amber-600">{redemptions.length} รายการ</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>
        </button>

        {/* Option 3: Notification Settings */}
        <div className="p-3.5 flex items-center justify-between rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <Settings className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">การตั้งค่าการแจ้งเตือน</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={user.notificationEnabled}
              onChange={(e) => onUpdateUser({ notificationEnabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#2E3F6E]" />
          </label>
        </div>

        {/* Option 4: Language Switcher */}
        <button
          onClick={handleToggleLanguage}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 rounded-2xl transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <Globe className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">ภาษา (Language)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-[#2E3F6E]">
              {user.language === 'th' ? 'ไทย (TH)' : 'English (EN)'}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>
        </button>

        {/* Option 5: About App */}
        <button
          onClick={() => setShowAboutModal(true)}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 rounded-2xl transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-50 text-cyan-700">
              <Info className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">เกี่ยวกับแอป Route2Refill</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* Option 6: Help & Support */}
        <button
          onClick={() => setShowHelpModal(true)}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 rounded-2xl transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700">
              <HelpCircle className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-700">ติดต่อ/ช่วยเหลือ</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Logout Action Button (Separate Red Group) */}
      <div className="bg-white rounded-3xl p-2 border border-slate-200/80 shadow-sm">
        <button
          onClick={onLogout}
          className="w-full p-3.5 flex items-center justify-between hover:bg-rose-50 rounded-2xl transition-colors text-rose-600 font-bold text-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
              <LogOut className="w-4 h-4" />
            </div>
            <span>ออกจากระบบ</span>
          </div>
          <ChevronRight className="w-4 h-4 text-rose-400" />
        </button>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#2E3F6E]">แก้ไขข้อมูลส่วนตัว</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">ชื่อผู้ใช้งาน</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#2E3F6E] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">อีเมล</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#2E3F6E] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="py-2.5 rounded-xl bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white font-bold text-xs shadow-md"
                >
                  บันทึกการเปลี่ยนแปลง
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* About App Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3 border border-slate-100 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#2E3F6E] text-[#F4D35E] flex items-center justify-center mx-auto mb-1">
              <Droplets className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-[#2E3F6E]">Route2Refill</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              แอปพลิเคชันนำทางค้นหาจุดบริการเติมน้ำสะอาดฟรีและร้านค้ารักษ์โลก เพื่อส่งเสริมการพกขวดน้ำส่วนตัวและลดขยะขวดพลาสติกแบบใช้ครั้งเดียวทิ้งในประเทศไทย
            </p>

            <div className="bg-slate-50 p-3 rounded-2xl text-left space-y-1 text-[11px] text-slate-600">
              <p>🌱 <strong>พันธกิจ:</strong> ลดขวดพลาสติก 10,000,000 ขวดในปี 2026</p>
              <p>เวอร์ชัน: 1.0.0 (Material 3 Edition)</p>
            </div>

            <button
              onClick={() => setShowAboutModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#2E3F6E] text-white font-bold text-xs"
            >
              ปิดหน้าต่าง
            </button>
          </motion.div>
        </div>
      )}

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3 border border-slate-100 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#2E3F6E]">ศูนย์ช่วยเหลือ & ติดต่อ</h3>
            <p className="text-xs text-slate-500">
              หากเจอปัญหาในการสแกน QR หรือมีข้อเสนอแนะเพิ่มเติม ติดต่อทีมงานได้ที่:
            </p>

            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-700 font-medium space-y-2">
              <p>📧 อีเมล: support@route2refill.org</p>
              <p>💬 LINE Official: @Route2Refill</p>
            </div>

            <button
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#2E3F6E] text-white font-bold text-xs"
            >
              ปิดหน้าต่าง
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
