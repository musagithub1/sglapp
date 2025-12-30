// User Types
export type UserRole = 'user' | 'influencer' | 'admin';

export interface User {
  id: string;
  username: string; // @sglapper_name format
  email: string;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  dateOfBirth: Date;
  location: {
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  phone: string;
  photoURL: string;
  role: UserRole;
  referralCode: string;
  referredBy?: string;
  totalPoints: number;
  totalCards: number;
  balance: number;
  language: 'en' | 'es';
  createdAt: Date;
  updatedAt: Date;
}

// Card Types
export type CardEvolution = 'bronze' | 'silver' | 'gold' | 'titanium' | 'diamond' | 'epic';

export interface Card {
  id: string;
  name: string;
  description: string;
  imageURL: string;
  albumId: string;
  basePoints: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  createdAt: Date;
}

export interface UserCard {
  id: string;
  cardId: string;
  userId: string;
  evolution: CardEvolution;
  duplicates: number;
  totalPoints: number;
  obtainedAt: Date;
  obtainedVia: 'scan' | 'purchase' | 'auction' | 'trade';
  isLocked: boolean; // Locked when in auction
  evolutionHistory: {
    evolution: CardEvolution;
    date: Date;
  }[];
}

// Album Types
export type AlbumStatus = 'active' | 'closed' | 'archived';

export interface Album {
  id: string;
  title: string;
  description: string;
  coverImageURL: string;
  totalCards: number;
  cardIds: string[];
  status: AlbumStatus;
  startDate: Date;
  endDate?: Date;
  createdAt: Date;
}

export interface UserAlbumProgress {
  albumId: string;
  userId: string;
  collectedCards: number;
  completedAt?: Date;
}

// Code Types
export type CodeType = 'qr' | 'alphanumeric';

export interface RedemptionCode {
  id: string;
  code: string;
  type: CodeType;
  cardId: string;
  isUsed: boolean;
  usedBy?: string;
  usedAt?: Date;
  expiresAt?: Date;
  isPromotional: boolean;
  createdAt: Date;
}

// Store Types
export interface Pack {
  id: string;
  albumId: string;
  name: string;
  description: string;
  cardCount: number;
  price: number;
  currency: string;
  imageURL: string;
  isAvailable: boolean;
}

export interface Purchase {
  id: string;
  userId: string;
  packId: string;
  cardIds: string[];
  amount: number;
  currency: string;
  paymentMethod: 'stripe' | 'mercadopago' | 'paypal';
  paymentId: string;
  influencerCode?: string;
  influencerCommission?: number;
  createdAt: Date;
}

// Marketplace/Auction Types
export type AuctionStatus = 'active' | 'ended' | 'cancelled';

export interface Auction {
  id: string;
  sellerId: string;
  userCardId: string;
  cardId: string;
  basePrice: number;
  currentPrice: number;
  highestBidderId?: string;
  status: AuctionStatus;
  endsAt: Date;
  bids: Bid[];
  createdAt: Date;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  amount: number;
  createdAt: Date;
}

// Social Types
export type FriendshipStatus = 'pending' | 'accepted' | 'rejected' | 'blocked';
export type PostPrivacy = 'only_me' | 'friends' | 'everyone';

export interface Friendship {
  id: string;
  requesterId: string;
  addresseeId: string;
  status: FriendshipStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  id: string;
  authorId: string;
  text?: string;
  imageURL?: string;
  externalLink?: string;
  privacy: PostPrivacy;
  likesCount: number;
  dislikesCount: number;
  savesCount: number;
  commentsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PostReaction {
  id: string;
  postId: string;
  userId: string;
  type: 'like' | 'dislike' | 'save';
  createdAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  text: string;
  createdAt: Date;
}

// Balance/Withdrawal Types
export type WithdrawalStatus = 'pending' | 'paid';

export interface Withdrawal {
  id: string;
  userId: string;
  amount: number;
  status: WithdrawalStatus;
  requestedAt: Date;
  paidAt?: Date;
  adminNotes?: string;
}

// Notification Types
export type NotificationType = 
  | 'friend_request'
  | 'friend_accepted'
  | 'auction_bid'
  | 'auction_won'
  | 'auction_sold'
  | 'card_obtained'
  | 'card_evolved'
  | 'referral_bonus'
  | 'withdrawal_paid'
  | 'system';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  createdAt: Date;
}

// Referral Types
export interface Referral {
  id: string;
  referrerId: string;
  referredUserId: string;
  pointsEarned?: number;
  commissionEarned?: number;
  createdAt: Date;
}

// Banner Types
export interface Banner {
  id: string;
  imageURL: string;
  linkURL: string;
  title: string;
  isActive: boolean;
  order: number;
  createdAt: Date;
}

// Admin Types
export interface AdminLog {
  id: string;
  adminId: string;
  action: string;
  details: Record<string, unknown>;
  createdAt: Date;
}

// Evolution points multiplier
export const EVOLUTION_POINTS_MULTIPLIER: Record<CardEvolution, number> = {
  bronze: 1,
  silver: 1.5,
  gold: 2,
  titanium: 2.5,
  diamond: 3,
  epic: 4,
};

export const EVOLUTION_ORDER: CardEvolution[] = [
  'bronze',
  'silver',
  'gold',
  'titanium',
  'diamond',
  'epic',
];

export const DUPLICATES_FOR_EVOLUTION = 10;
