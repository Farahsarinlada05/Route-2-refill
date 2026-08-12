import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppNotification, TabType } from '../types';
import { X, Bell, Droplet, Clock, Gift, CheckCircle2, Sparkles, CheckCheck } from 'lucide-react';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onNotificationClick: (notif: AppNotification) => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onNotificationClick,
}) => {
  if (!isOpen) return null;

  const todayNotifs = notifications.filter((n) => n.timestamp.includes('นาที') || n.timestamp.includes('ชั่วโมง'));
  const earlierNotifs = notifications.filter((n) => !n.timestamp.includes('นาที') && !n.timestamp.includes('ชั่วโมง'));

  const getNotifIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'refill_reminder':
        return <Droplet className="w-4 h-4 text-blue-500" />;
      case 'points_expiring':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'new_reward':
        return <Gift className="w-4 h-4 text-purple-500" />;
      case 'checkin_success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default:
        return <Bell className="w-4 h-4 text-[#2E3F6E]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="bg-[#2E3F6E] p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 text-[#F4D35E]">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">ศูนย์แจ้งเตือน</h2>
              <p className="text-[11px] text-slate-300">ข่าวสาร และคำเตือนเติมน้ำประจำวัน</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllAsRead}
              title="ทำเครื่องหมายว่าอ่านแล้วทั้งหมด"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-[#F4D35E] font-medium flex items-center gap-1 transition-colors"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">อ่านแล้วทั้งหมด</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* List Section */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-xs font-medium">ไม่มีรายการแจ้งเตือนใหม่</p>
            </div>
          ) : (
            <>
              {/* Today Notifications */}
              {todayNotifs.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">วันนี้</h3>
                  {todayNotifs.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => onNotificationClick(notif)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] ${
                        !notif.isRead
                          ? 'bg-amber-50/50 border-amber-200/80 shadow-sm'
                          : 'bg-slate-50 border-slate-100 opacity-80'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-white shadow-sm shrink-0 mt-0.5">
                          {getNotifIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-xs font-bold text-[#2E3F6E] truncate">{notif.title}</h4>
                            <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                          {!notif.isRead && (
                            <span className="inline-block mt-2 text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                              ใหม่ • แตะเพื่อดูรายละเอียด
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Earlier Notifications */}
              {earlierNotifs.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">ก่อนหน้านี้</h3>
                  {earlierNotifs.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => onNotificationClick(notif)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all hover:scale-[1.01] ${
                        !notif.isRead
                          ? 'bg-amber-50/50 border-amber-200'
                          : 'bg-slate-50 border-slate-100'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-white shadow-sm shrink-0 mt-0.5">
                          {getNotifIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-xs font-bold text-[#2E3F6E] truncate">{notif.title}</h4>
                            <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
