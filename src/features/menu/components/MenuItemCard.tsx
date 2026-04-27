import type { MenuItem } from '@/entities/menu-item';
import { Card, Typography } from '@/shared/ui';

type MenuItemCardProps = {
  item: MenuItem;
};

const priceFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
});

export const MenuItemCard = ({ item }: MenuItemCardProps) => {
  return (
    <Card className="hover-lift grid gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-ink dark:text-white">{item.name}</h3>
          <Typography className="mt-1" variant="small">
            {item.description}
          </Typography>
        </div>
        <span className="shrink-0 rounded-full bg-clay/10 px-3 py-1 text-sm font-bold text-clay dark:bg-coral/10 dark:text-coral">
          {item.priceCents > 0 ? priceFormatter.format(item.priceCents / 100) : 'wycena'}
        </span>
      </div>
      {!item.isAvailable ? (
        <span className="w-fit rounded-md bg-ink/5 px-2 py-1 text-xs font-semibold text-ink/60 dark:bg-white/10 dark:text-white/60">
          Tymczasowo niedostępne
        </span>
      ) : null}
    </Card>
  );
};
