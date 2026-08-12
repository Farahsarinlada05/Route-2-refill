import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RefillPoint } from '../types';
import { X, MapPin, Clock, Navigation, CheckCircle2, AlertTriangle, Star, Droplets, Share2, ThumbsUp, Send } from 'lucide-react';

interface ShopDetailModalProps {
  shop: RefillPoint | null;
  onClose: () => void;
  onCheckIn: (shop: RefillPoint) => void;
}

export const ShopDetailModal: React.FC<ShopDetailModalProps> = ({ shop, onClose, onCheckIn }) => {
  const [newReviewText, setNewReviewText] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewsList, setReviewsList] = useState([
    {
      id: 'rev_1',
      author: 'อนันต์ สายกรีน',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      rating: 5,
      date: '2 วันที่แล้ว',
      comment: 'น้ำเย็นเจี๊ยบ บริการดีมาก ร้านสะอาด ไส้กรองเพิ่งเปลี่ยนน้ำรสชาติดีครับ!',
    },
    {
      id: 'rev_2',
      author: 'พลอยใส Eco Girl',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      rating: 4,
      date: '1 สัปดาห์ที่แล้ว',
      comment: 'พนักงานต้อนรับดีมาก นำแก้วไปเองสแกน QR ได้แต้มง่ายสุดๆ ค่ะ',
    },
  ]);

  if (!shop) return null;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;
    setReviewsList([
      {
        id: `rev_${Date.now()}`,
        author: 'คุณ (ผู้ใช้งานปัจจุบัน)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        rating: newRating,
        date: 'เมื่อครู่นี้',
        comment: newReviewText,
      },
      ...reviewsList,
    ]);
    setNewReviewText('');
  };

  const handleOpenGoogleMaps = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name} ${shop.address}`)}`;
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 p-0 sm:p-4 backdrop-blur-sm overflow-hidden">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col"
      >
        {/* Shop Banner Image Header */}
        <div className="relative h-52 w-full bg-slate-200 shrink-0">
          <img
            src={shop.imageUrl}
            alt={shop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Share Button */}
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: shop.name,
                  text: `มาเติมน้ำฟรีได้ที่ ${shop.name} ด้วยแอป Route2Refill`,
                  url: window.location.href,
                }).catch(() => {});
              }
            }}
            className="absolute top-4 right-15 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Badge: Category */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F4D35E] text-[#2E3F6E] shadow-sm">
              {shop.category === 'cafe'
                ? 'ร้านกาแฟ'
                : shop.category === 'public'
                ? 'จุดน้ำสาธารณะ'
                : 'ร้านสะดวกซื้อ'}
            </span>
            <div className="flex items-center gap-1 bg-black/50 text-amber-300 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-300 stroke-amber-300" />
              <span>{shop.rating}</span>
              <span className="text-white/70">({shop.reviewCount})</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-5 flex-1">
          {/* Shop Title & Filter Status */}
          <div>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-xl font-bold text-[#2E3F6E]">{shop.name}</h2>
              {/* Filter Status Badge */}
              {shop.filterStatus === 'ok' ? (
                <div className="shrink-0 flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Filter OK</span>
                </div>
              ) : (
                <div className="shrink-0 flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>ต้องตรวจสอบ</span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>ตรวจสอบไส้กรองล่าสุด: {shop.lastFilterChecked}</span>
            </p>
          </div>

          {/* Address & Hours */}
          <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2 text-xs text-slate-700 border border-slate-100">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#2E3F6E] shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-semibold block text-slate-800">ที่อยู่</span>
                <span>{shop.address}</span>
                <span className="ml-2 font-semibold text-[#2E3F6E]">
                  ({shop.distanceMeters} ม. • เดิน {shop.walkTimeMin} นาที)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="font-semibold text-slate-800">เวลาทำการ: </span>
                <span>{shop.openHours}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              เกี่ยวกับจุดบริการนี้
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">{shop.description}</p>
          </div>

          {/* Water Options */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-blue-500" />
              <span>ประเภทน้ำดื่มที่มีบริการ</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {shop.waterTypes.map((type, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-blue-50 text-blue-800 border border-blue-100 text-xs font-medium"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleOpenGoogleMaps}
              className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#2E3F6E] font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-slate-200"
            >
              <Navigation className="w-4 h-4 fill-[#2E3F6E]" />
              <span>นำทาง (Google Maps)</span>
            </button>

            <button
              onClick={() => {
                onCheckIn(shop);
              }}
              className="py-3 px-4 rounded-2xl bg-[#2E3F6E] hover:bg-[#1E2B4D] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-[#2E3F6E]/20 active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F4D35E]" />
              <span>เช็คอินที่นี่ (+10 แต้ม)</span>
            </button>
          </div>

          {/* Reviews Section */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#2E3F6E] flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>รีวิวจากผู้ใช้งาน ({reviewsList.length})</span>
              </h3>
            </div>

            {/* Write Review Form */}
            <form onSubmit={handleAddReview} className="bg-slate-50 p-3 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-slate-600">ให้คะแนน:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= newRating ? 'fill-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="เขียนความคิดเห็นเกี่ยวกับจุดเติมน้ำนี้..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#2E3F6E]"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-[#2E3F6E] text-white hover:bg-[#1E2B4D] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Reviews List */}
            <div className="space-y-3">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="bg-slate-50/70 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <img
                        src={rev.avatar}
                        alt={rev.author}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs font-bold text-slate-700">{rev.author}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
