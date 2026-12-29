/**
 * Future mobile-app domain contracts for Toska Kahve.
 * Kept strictly as typed interfaces — no fake backend or mock user data.
 */

import type { BranchId } from '../types';

export interface UserProfile {
  id: string;
  displayName: string;
  phoneNumber?: string;
  email?: string;
  preferredBranchId: BranchId;
  preferredLanguage: 'id' | 'en';
  createdAtIso: string;
}

export interface FavoriteItem {
  userId: string;
  menuItemId: string;
  addedAtIso: string;
}

export interface LoyaltyAccount {
  userId: string;
  pointsBalance: number;
  tierName: string;
  updatedAtIso: string;
}

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  deltaPoints: number;
  reason: string;
  branchId: BranchId;
  createdAtIso: string;
}

export interface OrderLine {
  menuItemId: string;
  name: string;
  quantity: number;
  unitPriceIdr: number | null;
  notes?: string;
}

export interface OrderDraft {
  branchId: BranchId;
  channel: 'dine_in' | 'pickup' | 'whatsapp' | 'delivery';
  lines: OrderLine[];
  customerNote?: string;
}

export interface ProductReview {
  id: string;
  menuItemId?: string;
  branchId: BranchId;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  verifiedPurchase: boolean;
  createdAtIso: string;
}

/**
 * Repository contracts to be backed by a real API / Firebase / Cloud SQL
 * once the mobile app phase starts.
 */
export interface CatalogRepository {
  getBranchById(id: BranchId): Promise<unknown>;
  listMenuItems(branchId?: BranchId): Promise<unknown[]>;
}
