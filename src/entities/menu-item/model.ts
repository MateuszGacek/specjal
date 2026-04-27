export type MenuItemCategory = 'starter' | 'main' | 'dessert' | 'drink';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuItemCategory;
  priceCents: number;
  isAvailable: boolean;
};
