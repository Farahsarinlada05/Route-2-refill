import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, QrCode, Gift, ArrowRight, Mail, Lock, User as UserIcon, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface OnboardingLoginViewProps {
  onLoginSuccess: (userName?: string, isGuest?: boolean) => void;
}

const ONBOARDING_SLIDES = [
  {
    icon: MapPin,
    title: '1) หาจุดเติมน้ำใกล้คุณ',
    subtitle: 'ค้นหาร้านกาแฟ จุดน้ำสาธารณะ และร้านสะดวกซื้อใกล้คุณ พร้อมดูสถานะไส้กรองน้ำแบบเรียลไทม์',
    color: 'bg-blue-50 text-[#2E3F6E]',
    badgeBg: 'bg-[#2E3F6E]/10 text-[#2E3F6E]',
  },
  {
    icon: QrCode,
    title: '2) เช็คอินรับแต้ม',
    subtitle: 'นำขวดน้ำมารีฟิลที่จุดเติมน้ำ แล้วสแกน QR Code เพื่อรับ +10 แต้มและสะสมสถิติลดขวดพลาสติก',
    color: 'bg-emerald-50 text-emerald-700',
    badgeBg: 'bg-emerald-100 text-emerald-800',
  },
  {
    icon: Gift,
    title: '3) แลกของรางวัลสุดคุ้ม',
    subtitle: 'นำแต้มมาแลกกระเป๋าผ้า ร่มพับ แก้วน้ำพกพา หรือคูปองส่วนลดจากร้านค้าพาร์ทเนอร์',
    color: 'bg-amber-50 text-amber-800',
    badgeBg: 'bg-amber-100 text-amber-900',
  },
];

export const OnboardingLoginView: React.FC<OnboardingLoginViewProps> = ({ onLoginSuccess }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const currentSlide = ONBOARDING_SLIDES[slideIndex];

  const handleNextSlide = () => {
    if (slideIndex < ONBOARDING_SLIDES.length - 1) {
      setSlideIndex((prev) => prev + 1);
    } else {
      setShowLogin(true);
    }
  };

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน');
      return;
    }
    if (isRegister && !name) {
      setErrorMessage('กรุณากรอกชื่อผู้ใช้');
      return;
    }
    setErrorMessage('');
    onLoginSuccess(isRegister ? name : 'คุณสมชาย สายกรีน', false);
  };

  const handleGoogleLogin = () => {
    onLoginSuccess('คุณสมชาย สายกรีน (Google User)', false);
  };

  const handleAppleLogin = () => {
    onLoginSuccess('คุณสมชาย สายกรีน (Apple User)', false);
  };

  const handleGuestLogin = () => {
    onLoginSuccess('ผู้ใช้งานทั่วไป (Guest)', true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-100 my-auto"
      >
        {!showLogin ? (
          /* ONBOARDING CAROUSEL SLIDES */
          <div className="p-6 md:p-8 flex flex-col items-center text-center min-h-[500px] justify-between">
            <div className="w-full flex justify-between items-center mb-4">
              <div className="flex items-center gap-1.5">
                {ONBOARDING_SLIDES.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === slideIndex ? 'w-8 bg-[#2E3F6E]' : 'w-2 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setShowLogin(true)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 px-3 py-1 rounded-full hover:bg-slate-100 transition-colors"
              >
                ข้ามทั้งหมด
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center my-6"
              >
                <div
                  className={`w-28 h-28 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-slate-100 ${currentSlide.color}`}
                >
                  <currentSlide.icon className="w-14 h-14" />
                </div>

                <span className={`text-xs font-bold px-3 py-1 rounded-full mb-3 ${currentSlide.badgeBg}`}>
                  ขั้นตอนที่ {slideIndex + 1} จาก 3
                </span>

                <h2 className="text-2xl font-bold text-[#2E3F6E] mb-3">{currentSlide.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xs">{currentSlide.subtitle}</p>
              </motion.div>
            </AnimatePresence>

            <div className="w-full space-y-3 pt-4">
              <button
                onClick={handleNextSlide}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#2E3F6E] text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#2E3F6E]/20 hover:bg-[#1E2B4D] active:scale-[0.98] transition-all"
              >
                <span>{slideIndex === ONBOARDING_SLIDES.length - 1 ? 'เริ่มต้นใช้งาน' : 'ถัดไป'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={handleGuestLogin}
                className="w-full py-2.5 text-xs font-medium text-slate-500 hover:text-[#2E3F6E] transition-colors"
              >
                ใช้งานแบบ Guest (จำกัดฟีเจอร์)
              </button>
            </div>
          </div>
        ) : (
          /* LOGIN / REGISTER FORM */
          <div className="p-6 md:p-8 flex flex-col justify-between">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#2E3F6E] text-[#F4D35E] mb-3 shadow-md">
                <QrCode className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#2E3F6E]">
                {isRegister ? 'สมัครสมาชิกใหม่' : 'ยินดีต้อนรับกลับมา'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isRegister ? 'สร้างบัญชีเพื่อสะสมแต้มและแลกของรางวัล' : 'เข้าสู่ระบบ Route2Refill เพื่อสะสมแต้มลดขวดพลาสติก'}
              </p>
            </div>

            {/* Social Logins */}
            <div className="space-y-2.5 mb-6">
              <button
                onClick={handleGoogleLogin}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>เข้าสู่ระบบด้วย Google</span>
              </button>

              <button
                onClick={handleAppleLogin}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-black text-white font-medium text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.68-.82 1.14-1.97.98-3.12-1 .04-2.21.67-2.88 1.45-.6.69-1.12 1.83-.98 2.96 1.12.09 2.22-.56 2.88-1.29" />
                </svg>
                <span>เข้าสู่ระบบด้วย Apple</span>
              </button>
            </div>

            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <span className="relative bg-white px-3 text-xs text-slate-400 font-medium">หรือด้วยอีเมล</span>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Email Form */}
            <form onSubmit={handleSubmitEmail} className="space-y-3">
              {isRegister && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">ชื่อ-นามสกุล</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      placeholder="สมชาย สายกรีน"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#2E3F6E] focus:ring-2 focus:ring-[#2E3F6E]/20 outline-none transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">อีเมล</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="email"
                    placeholder="example@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#2E3F6E] focus:ring-2 focus:ring-[#2E3F6E]/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">รหัสผ่าน</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#2E3F6E] focus:ring-2 focus:ring-[#2E3F6E]/20 outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-4 rounded-xl bg-[#2E3F6E] text-white font-semibold text-sm shadow-md shadow-[#2E3F6E]/20 hover:bg-[#1E2B4D] active:scale-[0.98] transition-all"
              >
                {isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
              </button>
            </form>

            {/* Toggle Register / Login */}
            <div className="mt-4 text-center text-xs text-slate-600">
              {isRegister ? 'มีบัญชีอยู่แล้ว?' : 'ยังไม่มีบัญชี?'}{' '}
              <button
                onClick={() => {
                  setIsRegister(!isRegister);
                  setErrorMessage('');
                }}
                className="font-bold text-[#2E3F6E] hover:underline"
              >
                {isRegister ? 'เข้าสู่ระบบ' : 'สมัครสมาชิกฟรี'}
              </button>
            </div>

            {/* Guest Action */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <button
                onClick={handleGuestLogin}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>ใช้งานแบบ Guest (ทดลองเข้าใช้งานทั่วไป)</span>
              </button>
              <p className="text-[10px] text-slate-400 mt-1">
                *Guest จะไม่สามารถบันทึกประวัติเช็คอินหรือแลกของรางวัลได้
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
