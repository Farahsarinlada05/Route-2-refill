import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TabType,
  User,
  RefillPoint,
  CheckIn,
  Reward,
  Redemption,
  AppNotification,
} from './types';
import {
  INITIAL_USER,
  INITIAL_REFILL_POINTS,
  INITIAL_REWARDS,
  INITIAL_CHECKINS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REDEMPTIONS,
} from './data/mockData';

// Components
import { SplashView } from './components/SplashView';
import { OnboardingLoginView } from './components/OnboardingLoginView';
import { Navbar } from './components/Navbar';
import { HomeTab } from './components/HomeTab';
import { MapTab } from './components/MapTab';
import { CheckInTab } from './components/CheckInTab';
import { RewardsTab } from './components/RewardsTab';
import { ProfileTab } from './components/ProfileTab';
import { ShopDetailModal } from './components/ShopDetailModal';
import { NotificationCenterModal } from './components/NotificationCenterModal';
import { Bell, Droplet, Sparkles, X, ShieldAlert } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [initialMapFilter, setInitialMapFilter] = useState<string | undefined>(undefined);
  const [initialRewardFilter, setInitialRewardFilter] = useState<string | undefined>(undefined);

  // App Data State
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [refillPoints, setRefillPoints] = useState<RefillPoint[]>(INITIAL_REFILL_POINTS);
  const [rewards, setRewards] = useState<Reward[]>(INITIAL_REWARDS);
  const [checkInHistory, setCheckInHistory] = useState<CheckIn[]>(INITIAL_CHECKINS);
  const [redemptions, setRedemptions] = useState<Redemption[]>(INITIAL_REDEMPTIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Modals & Overlays
  const [selectedShopDetail, setSelectedShopDetail] = useState<RefillPoint | null>(null);
  const [isNotifCenterOpen, setIsNotifCenterOpen] = useState(false);
  const [inAppToast, setInAppToast] = useState<{ title: string; message: string } | null>(null);

  // Check login state from localStorage on load
  useEffect(() => {
    const savedUser = localStorage.getItem('route2refill_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setIsLoggedIn(true);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save user state
  const updateUser = (updatedFields: Partial<User>) => {
    setUser((prev) => {
      const next = { ...prev, ...updatedFields };
      localStorage.setItem('route2refill_user', JSON.stringify(next));
      return next;
    });
  };

  const handleLoginSuccess = (userName?: string, isGuest: boolean = false) => {
    const updated = {
      ...user,
      name: userName || 'สมชาย สายกรีน',
      isGuest: isGuest,
    };
    setUser(updated);
    setIsLoggedIn(true);
    localStorage.setItem('route2refill_user', JSON.stringify(updated));

    // Trigger welcoming toast notification
    triggerInAppToast(
      'เข้าสู่ระบบสำเร็จ! 💧',
      isGuest ? 'คุณอยู่ในโหมด Guest ค้นหาจุดเติมน้ำได้ฟรี' : `ยินดีต้อนรับคุณ ${userName || 'สมชาย'} สะสมแต้มต่อได้เลย`
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('route2refill_user');
  };

  // Toast trigger
  const triggerInAppToast = (title: string, message: string) => {
    setInAppToast({ title, message });
    setTimeout(() => {
      setInAppToast(null);
    }, 4000);
  };

  // Perform Check-in
  const handleCheckInSuccess = (shopName: string, pointsEarned: number) => {
    const newCheckIn: CheckIn = {
      id: `chk_${Date.now()}`,
      userId: user.id,
      refillPointId: 'shop_001',
      shopName: shopName,
      timestamp: 'เมื่อสักครู่นี้',
      pointsEarned: pointsEarned,
    };

    setCheckInHistory((prev) => [newCheckIn, ...prev]);

    // Update user points and saved bottles
    const newPoints = user.totalPoints + pointsEarned;
    const newSaved = user.totalBottlesSaved + 1;
    const newMonthlySaved = user.monthlyBottlesSaved + 1;

    updateUser({
      totalPoints: newPoints,
      totalBottlesSaved: newSaved,
      monthlyBottlesSaved: newMonthlySaved,
    });

    // Create Notification
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: user.id,
      title: `เช็คอินสำเร็จที่ ${shopName}! 🎉`,
      message: `รับ +${pointsEarned} แต้ม และช่วยสะสมสถิติลดขวดพลาสติก 1 ขวด`,
      type: 'checkin_success',
      timestamp: 'เมื่อสักครู่นี้',
      isRead: false,
      linkToTab: 'checkin',
    };

    setNotifications((prev) => [newNotif, ...prev]);
    triggerInAppToast(`เช็คอินสำเร็จ (+${pointsEarned} แต้ม)`, `คุณเติมน้ำที่ ${shopName} เรียบร้อยแล้ว`);
  };

  // Perform Redeem Reward
  const handleRedeemReward = (reward: Reward) => {
    if (user.totalPoints < reward.pointsRequired) return;

    // Deduct points
    updateUser({
      totalPoints: user.totalPoints - reward.pointsRequired,
    });

    // Add Redemption
    const newRedemption: Redemption = {
      id: `red_${Date.now()}`,
      userId: user.id,
      rewardId: reward.id,
      rewardName: reward.name,
      rewardImage: reward.imageUrl,
      pointsUsed: reward.pointsRequired,
      redeemedAt: 'เมื่อสักครู่นี้',
      status: 'active',
      redemptionCode: `R2R-${Math.random().toString(36).substring(2, 7).toUpperCase()}-990`,
    };

    setRedemptions((prev) => [newRedemption, ...prev]);

    // Notification
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: user.id,
      title: `แลกของรางวัลสำเร็จ: ${reward.name} 🎁`,
      message: `หักคะแนน ${reward.pointsRequired} แต้ม แสดง QR Code ที่หน้าโปรไฟล์เพื่อรับของรางวัล`,
      type: 'new_reward',
      timestamp: 'เมื่อสักครู่นี้',
      isRead: false,
      linkToTab: 'rewards',
    };

    setNotifications((prev) => [newNotif, ...prev]);
    triggerInAppToast('แลกของรางวัลสำเร็จ!', reward.name);
  };

  // Notification Handling
  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkAllNotifsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notif: AppNotification) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
    );
    setIsNotifCenterOpen(false);

    if (notif.linkToTab) {
      setActiveTab(notif.linkToTab);
    }
  };

  const handleNavigateTabWithFilter = (tab: TabType, filterType?: string) => {
    setActiveTab(tab);
    if (tab === 'map') setInitialMapFilter(filterType);
    if (tab === 'rewards') setInitialRewardFilter(filterType);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex justify-center selection:bg-[#2E3F6E] selection:text-white">
      {/* Mobile Shell Container */}
      <div className="w-full max-w-md bg-slate-50 min-h-screen relative shadow-2xl overflow-x-hidden flex flex-col">
        {/* Screen 0: Splash Screen */}
        <AnimatePresence>
          {showSplash && (
            <SplashView onComplete={() => setShowSplash(false)} />
          )}
        </AnimatePresence>

        {/* Screen 0.5: Onboarding & Login View if not logged in */}
        {!showSplash && !isLoggedIn && (
          <OnboardingLoginView onLoginSuccess={handleLoginSuccess} />
        )}

        {/* Main App Content */}
        {!showSplash && isLoggedIn && (
          <main className="flex-1 relative">
            {/* Guest Banner if Guest User */}
            {user.isGuest && (
              <div className="bg-amber-500 text-slate-900 text-[11px] font-bold px-4 py-1.5 flex items-center justify-between sticky top-0 z-30 shadow-xs">
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>ใช้งานแบบ Guest: เช็คอินและแลกของรางวัลจำกัด</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="underline hover:text-white font-black"
                >
                  เข้าสู่ระบบจริง
                </button>
              </div>
            )}

            {/* In-App Pop-up Toast Banner */}
            <AnimatePresence>
              {inAppToast && (
                <motion.div
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  className="fixed top-3 left-4 right-4 max-w-md mx-auto z-50 bg-[#2E3F6E] text-white p-3.5 rounded-2xl shadow-xl border border-white/20 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#F4D35E] text-[#2E3F6E] shrink-0 font-bold">
                      <Droplet className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#F4D35E]">{inAppToast.title}</h4>
                      <p className="text-[11px] text-slate-200 line-clamp-1">{inAppToast.message}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setInAppToast(null)}
                    className="p-1 text-slate-300 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active Tab View Rendering */}
            <AnimatePresence mode="wait">
              {activeTab === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <HomeTab
                    user={user}
                    onToggleNotification={(enabled) => updateUser({ notificationEnabled: enabled })}
                    unreadNotifCount={unreadNotifCount}
                    onOpenNotifications={() => setIsNotifCenterOpen(true)}
                    onSelectShop={(shop) => setSelectedShopDetail(shop)}
                    refillPoints={refillPoints}
                    onNavigateTab={handleNavigateTabWithFilter}
                  />
                </motion.div>
              )}

              {activeTab === 'map' && (
                <motion.div
                  key="map"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapTab
                    refillPoints={refillPoints}
                    onSelectShop={(shop) => setSelectedShopDetail(shop)}
                    initialFilter={initialMapFilter}
                    onBackToHome={() => setActiveTab('home')}
                  />
                </motion.div>
              )}

              {activeTab === 'checkin' && (
                <motion.div
                  key="checkin"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckInTab
                    user={user}
                    checkInHistory={checkInHistory}
                    refillPoints={refillPoints}
                    onCheckInSuccess={handleCheckInSuccess}
                    onNavigateToMap={() => setActiveTab('map')}
                  />
                </motion.div>
              )}

              {activeTab === 'rewards' && (
                <motion.div
                  key="rewards"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <RewardsTab
                    user={user}
                    rewards={rewards}
                    redemptions={redemptions}
                    onRedeemReward={handleRedeemReward}
                    initialFilter={initialRewardFilter}
                  />
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProfileTab
                    user={user}
                    redemptions={redemptions}
                    onUpdateUser={updateUser}
                    onLogout={handleLogout}
                    onNavigateToRewardsClaimed={() => {
                      setActiveTab('rewards');
                      setInitialRewardFilter('claimed');
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Screen 1.1: Shop Detail Modal */}
            <AnimatePresence>
              {selectedShopDetail && (
                <ShopDetailModal
                  shop={selectedShopDetail}
                  onClose={() => setSelectedShopDetail(null)}
                  onCheckIn={(shop) => {
                    setSelectedShopDetail(null);
                    setActiveTab('checkin');
                    handleCheckInSuccess(shop.name, 10);
                  }}
                />
              )}
            </AnimatePresence>

            {/* Screen 6: Notification Center Modal */}
            <AnimatePresence>
              {isNotifCenterOpen && (
                <NotificationCenterModal
                  isOpen={isNotifCenterOpen}
                  onClose={() => setIsNotifCenterOpen(false)}
                  notifications={notifications}
                  onMarkAllAsRead={handleMarkAllNotifsRead}
                  onNotificationClick={handleNotificationClick}
                />
              )}
            </AnimatePresence>

            {/* Screen Fixed Bottom Navigation Bar (5 Tabs) */}
            <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
          </main>
        )}
      </div>
    </div>
  );
}
