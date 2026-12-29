import branchesData from '../data/branches.json';
import menuData from '../data/menu.json';
import beansData from '../data/beans.json';
import type { Branch, BranchId, MenuItem } from '../types';

/**
 * Clean data-access layer isolating JSON datasets from React components.
 * Ready to be swapped for an API / CMS / Google Sheet / Firebase source later.
 */
export function getBranches(): Branch[] {
  return branchesData.branches as Branch[];
}

export function getBranchById(id: BranchId): Branch {
  const all = getBranches();
  return all.find((b) => b.id === id) ?? all[0];
}

export function getBrandMeta() {
  return branchesData.brand;
}

export function getMenuData() {
  return {
    categories: menuData.categories,
    items: menuData.items as MenuItem[],
    priceSourceNote: menuData.priceSourceNote,
  };
}

export function getBeansData() {
  return beansData;
}
