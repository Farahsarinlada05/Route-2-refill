export type RefillCategory = 'cafe' | 'public' | 'convenience';

export type FilterStatus = 'ok' | 'check_required' | 'expired';

export interface RefillPoint {
  id: string;
  name: string;
  category: RefillCategory;
  lat: number;
  lng: number;
  address: string;
  openHours: string;
  filterStatus: FilterStatus;
  lastFilterChecked: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  distanceMeters: number;
  walkTimeMin: number;
  description: string;
  waterTypes: string[]; // e.g. ["น้ำเย็น", "น้ำอุณหภูมิห้อง", "น้ำแร่"]
}

export interface CheckIn {
  id: string;
  userId: string;
  refillPointId: string;
  shopName: string;
  timestamp: string; // ISO string or relative time
  pointsEarned: number;
}

export interface Reward {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  pointsRequired: number;
  stockRemaining: number;
  expiryDate: string; // e.g., '15 ก.ย. 2026'
  isExpiringSoon?: boolean;
}

export interface Redemption {
  id: string;
  userId: string;
  rewardId: string;
  rewardName: string;
  rewardImage: string;
  pointsUsed: number;
  redeemedAt: string;
  status: 'active' | 'used' | 'expired';
  redemptionCode: string;
}

export type NotificationType = 
  | 'refill_reminder' 
  | 'points_expiring' 
  | 'new_reward' 
  | 'checkin_success';

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  isRead: boolean;
  linkToTab?: 'home' | 'map' | 'checkin' | 'rewards' | 'profile';
  linkShopId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  totalPoints: number;
  totalBottlesSaved: number;
  monthlyTargetBottles: number;
  monthlyBottlesSaved: number;
  tier: string;
  joinDate: string;
  notificationEnabled: boolean;
  isGuest: boolean;
  language: 'th' | 'en';
}

export type TabType = 'map' | 'checkin' | 'home' | 'rewards' | 'profile';
