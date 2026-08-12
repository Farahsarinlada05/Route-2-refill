import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckIn, RefillPoint, User } from '../types';
import { QrCode, Camera, Keyboard, Sparkles, CheckCircle2, History, AlertCircle, ArrowRight, Droplet, Leaf, RefreshCw } from 'lucide-react';

interface CheckInTabProps {
  user: User;
  checkInHistory: CheckIn[];
  refillPoints: RefillPoint[];
  onCheckInSuccess: (shopName: string, pointsEarned: number) => void;
  onNavigateToMap: () => void;
}

export const CheckInTab: React.FC<CheckInTabProps> = ({
  user,
  checkInHistory,
  refillPoints,
  onCheckInSuccess,
  onNavigateToMap,
}) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [manualError, setManualError] = useState('');
  const [showRewardCelebration, setShowRewardCelebration] = useState(false);
  const [rewardedShopName, setRewardedShopName] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Start real web camera stream if requested
  const startCameraStream = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.log('Camera permission or availability fallback:', err);
    }
  };

  const stopCameraStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  // Trigger check-in process
  const triggerCheckIn = (shop: RefillPoint) => {
    stopCameraStream();
    setRewardedShopName(shop.name);
    setShowRewardCelebration(true);
    onCheckInSuccess(shop.name, 10);
  };

  const handleManualCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) {
      setManualError('กรุณากรอกรหัสเช็คอิน');
      return;
    }

    // Match code with existing shops or accept valid codes like REFILL10, CAFEA, MAMA
    const matchedShop = refillPoints.find(
      (s) =>
        s.name.toLowerCase().includes(manualCode.toLowerCase()) ||
        s.id.toLowerCase().includes(manualCode.toLowerCase())
    ) || refillPoints[0];

    setShowManualModal(false);
    setManualCode('');
    setManualError('');
    triggerCheckIn(matchedShop);
  };

  return (
    <div className="pb-28 pt-3 px-4 space-y-5 max-w-md mx-auto">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#2E3F6E]">Check-in</h1>
          <p className="text-[11px] text-slate-400">สแกน QR Code เพื่อสะสมแต้มลดขวดพลาสติก</p>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>+10 แต้ม/ครั้ง</span>
        </div>
      </div>

      {/* Main QR Scanner Box with Large Dashed Border */}
      <div className="relative rounded-3xl bg-slate-900 overflow-hidden shadow-xl p-6 text-white min-h-[320px] flex flex-col items-center justify-center text-center">
        {/* Real Camera Video Element */}
        {isCameraActive ? (
          <div className="absolute inset-0 z-0 bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {/* Animated Laser Scan Line */}
            <div className="absolute inset-x-8 top-1/4 h-1 bg-gradient-to-r from-transparent via-[#F4D35E] to-transparent shadow-lg shadow-[#F4D35E] animate-pulse" />
          </div>
        ) : null}

        {/* Dashed Border Target Frame */}
        <div className="relative z-10 w-56 h-56 rounded-2xl border-4 border-dashed border-[#F4D35E] p-4 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="w-16 h-16 rounded-2xl bg-[#2E3F6E]/90 text-[#F4D35E] flex items-center justify-center mb-3 shadow-md animate-pulse">
            <QrCode className="w-10 h-10" />
          </div>
          <p className="text-xs font-bold text-white max-w-[180px] leading-snug">
            สแกน QR Code ที่จุดรีฟิล
          </p>
          <p className="text-[10px] text-slate-300 mt-1">วางกล้องให้ตรงกับรหัส QR</p>
        </div>

        {/* Scan Actions & Demo QR Simulators */}
        <div className="relative z-10 mt-5 w-full space-y-2">
          {!isCameraActive ? (
            <button
              onClick={startCameraStream}
              className="w-full py-3 px-4 rounded-2xl bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Camera className="w-4 h-4 text-[#F4D35E]" />
              <span>เปิดกล้องสแกนจริง</span>
            </button>
          ) : (
            <button
              onClick={stopCameraStream}
              className="w-full py-2.5 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>ปิดกล้องสแกน</span>
            </button>
          )}

          {/* Quick Demo QR Buttons */}
          <div className="pt-2 border-t border-white/10">
            <span className="text-[10px] text-slate-400 block mb-1.5 font-medium">
              ทดสอบสแกน QR ร้านพันธมิตร (คลิกด้านล่าง):
            </span>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {refillPoints.slice(0, 3).map((shop) => (
                <button
                  key={shop.id}
                  onClick={() => triggerCheckIn(shop)}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-[#F4D35E] hover:text-[#2E3F6E] text-white text-[11px] font-semibold transition-all border border-white/20"
                >
                  ⚡ {shop.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Backup Option: Manual Code Entry */}
      <div className="text-center">
        <button
          onClick={() => setShowManualModal(true)}
          className="py-2.5 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-700 hover:border-[#2E3F6E] text-xs font-bold inline-flex items-center gap-2 transition-all"
        >
          <Keyboard className="w-4 h-4 text-[#2E3F6E]" />
          <span>กรอกรหัสด้วยตนเอง (กรณีสแกนไม่ได้)</span>
        </button>
      </div>

      {/* Check-in History Section: "Recent check-ins" */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#2E3F6E] flex items-center gap-1.5">
            <History className="w-4 h-4 text-slate-500" />
            <span>Recent check-ins ({checkInHistory.length})</span>
          </h2>
        </div>

        {checkInHistory.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl p-6 text-center border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <Droplet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#2E3F6E]">ยังไม่มีประวัติเช็คอิน</h3>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                ลองไปที่จุดรีฟิลใกล้คุณ นำขวดน้ำส่วนตัวไปเติมแล้วสแกน QR เพื่อรับแต้มครั้งแรก!
              </p>
            </div>
            <button
              onClick={onNavigateToMap}
              className="py-2.5 px-4 rounded-2xl bg-[#2E3F6E] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-md hover:bg-[#1E2B4D] transition-colors"
            >
              <span>ค้นหาจุดรีฟิลใกล้ฉัน</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          /* History List */
          <div className="space-y-2">
            {checkInHistory.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#2E3F6E]">{item.shopName}</h3>
                    <p className="text-[10px] text-slate-400">{item.timestamp}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    +{item.pointsEarned} แต้ม
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Manual Code Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-slate-100"
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-2">
                <Keyboard className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#2E3F6E]">กรอกรหัสจุดเติมน้ำ</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                ป้อนรหัส 4-6 หลักที่ติดไว้ ณ จุดบริการเติมน้ำ
              </p>
            </div>

            {manualError && (
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{manualError}</span>
              </div>
            )}

            <form onSubmit={handleManualCodeSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="เช่น REFILL10, CAFEA"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                className="w-full text-center text-sm font-bold tracking-widest uppercase py-3 px-4 rounded-xl border border-slate-300 focus:border-[#2E3F6E] focus:ring-2 focus:ring-[#2E3F6E]/20 outline-none"
              />

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="py-2.5 rounded-xl bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white font-bold text-xs shadow-md"
                >
                  ยืนยันรหัส
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Success Celebration Modal (+10 Points Animation) */}
      <AnimatePresence>
        {showRewardCelebration && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center space-y-4 border-4 border-[#F4D35E]"
            >
              {/* Particle Graphic */}
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-75" />
                <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg relative z-10">
                  <Leaf className="w-10 h-10 fill-white" />
                </div>
              </div>

              <div>
                <span className="text-3xl font-black text-emerald-600 block animate-bounce">
                  +10 แต้ม!
                </span>
                <h3 className="text-base font-bold text-[#2E3F6E] mt-1">เช็คอินสำเร็จแล้ว</h3>
                <p className="text-xs text-slate-600 mt-1">
                  ขอขอบคุณที่ร่วมเป็นส่วนหนึ่งในการลดขวดพลาสติก ณ <br />
                  <span className="font-bold text-[#2E3F6E]">{rewardedShopName}</span>
                </p>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs text-slate-600 font-medium">
                🌱 คุณช่วยประหยัดขวดพลาสติกเพิ่มขึ้นอีก 1 ขวด!
              </div>

              <button
                onClick={() => setShowRewardCelebration(false)}
                className="w-full py-3 rounded-2xl bg-[#2E3F6E] text-white font-bold text-xs shadow-lg hover:bg-[#1E2B4D] transition-colors"
              >
                รับทราบ และสะสมแต้มต่อ
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
