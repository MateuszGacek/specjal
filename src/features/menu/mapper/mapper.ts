import type { MenuItem, MenuItemCategory } from '@/entities/menu-item';
import type { RawMenuItem } from '@/features/menu/types';

const fallbackCategory: MenuItemCategory = 'main';

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const mapCategory = (category?: string): MenuItemCategory => {
  const normalized = category?.toLowerCase().trim();

  if (
    normalized === 'starter' ||
    normalized === 'main' ||
    normalized === 'dessert' ||
    normalized === 'drink'
  ) {
    return normalized;
  }

  if (normalized === 'zupa' || normalized === 'przystawka' || normalized === 'przystawki') {
    return 'starter';
  }

  if (normalized === 'danie' || normalized === 'dania' || normalized === 'obiady') {
    return 'main';
  }

  if (normalized === 'catering' || normalized === 'koryta') {
    return 'dessert';
  }

  if (normalized === 'napoj' || normalized === 'napój' || normalized === 'napoje') {
    return 'drink';
  }

  return fallbackCategory;
};

const mapPriceToCents = (price: RawMenuItem['price']) => {
  const normalizedPrice =
    typeof price === 'number' ? price : Number.parseFloat(price.replace(',', '.'));

  if (Number.isNaN(normalizedPrice)) {
    return 0;
  }

  return Math.round(normalizedPrice * 100);
};

const mapAvailability = (available: RawMenuItem['available']) => {
  if (typeof available === 'boolean') {
    return available;
  }

  if (typeof available === 'string') {
    return ['true', 'yes', 'tak', '1'].includes(available.toLowerCase().trim());
  }

  return true;
};

export const mapMenuItem = (rawItem: RawMenuItem): MenuItem => ({
  id: rawItem.id ?? toSlug(rawItem.name),
  name: rawItem.name,
  description: rawItem.description ?? '',
  category: mapCategory(rawItem.category),
  priceCents: mapPriceToCents(rawItem.price),
  isAvailable: mapAvailability(rawItem.available),
});
