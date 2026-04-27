import type { MenuItem } from '@/entities/menu-item';
import { mapMenuItem } from '@/features/menu/mapper';
import type { RawMenuItem } from '@/features/menu/types';
import { env } from '@/shared/lib/env';
import { fetcher } from '@/shared/lib/fetcher';

const mockMenuItems: RawMenuItem[] = [
  {
    id: 'zupa-dnia',
    name: 'Zupa dnia',
    description: 'Świeża, domowa zupa gotowana codziennie.',
    category: 'starter',
    price: '8',
    available: true,
  },
  {
    id: 'danie-dnia',
    name: 'Danie dnia',
    description: 'Codzienny domowy obiad w rozsądnej cenie.',
    category: 'main',
    price: '24',
    available: true,
  },
  {
    id: 'pierogi-recznie-klejone',
    name: 'Pierogi ręcznie klejone',
    description: 'Pierogi według staropolskich przepisów, lepione na miejscu.',
    category: 'main',
    price: '24',
    available: true,
  },
  {
    id: 'krokiety-golabki-placki',
    name: 'Krokiety, gołąbki i placki',
    description: 'Domowe klasyki kuchni polskiej dostępne zależnie od dnia.',
    category: 'main',
    price: '22',
    available: true,
  },
  {
    id: 'koryto-miesne',
    name: 'Koryto mięsne',
    description: 'Zestaw na imprezy okolicznościowe, skład dobierany do zamówienia.',
    category: 'main',
    price: '120',
    available: true,
  },
  {
    id: 'catering-okolicznosciowy',
    name: 'Catering okolicznościowy',
    description: 'Oferta na chrzciny, komunie, bankiety, firmy i imprezy plenerowe.',
    category: 'dessert',
    price: '0',
    available: true,
  },
  {
    id: 'kompot-domowy',
    name: 'Kompot domowy',
    description: 'Klasyczny napój do obiadu.',
    category: 'drink',
    price: '7',
    available: true,
  },
];

const getRawMenuItems = async (): Promise<RawMenuItem[]> => {
  if (env.googleSheetsMenuUrl) {
    return fetcher<RawMenuItem[]>(env.googleSheetsMenuUrl);
  }

  return mockMenuItems;
};

export const getMenu = async (): Promise<MenuItem[]> => {
  const rawItems = await getRawMenuItems();

  return rawItems.map(mapMenuItem);
};
