import type { MenuItem, MenuItemCategory } from '@/entities/menu-item';
import { MenuItemCard } from '@/features/menu/components';
import { Typography } from '@/shared/ui';

type MenuListProps = {
  items: MenuItem[];
};

const menuSections: ReadonlyArray<{ category: MenuItemCategory; title: string }> = [
  { category: 'starter', title: 'Zupy' },
  { category: 'main', title: 'Domowe obiady' },
  { category: 'dessert', title: 'Catering i koryta' },
  { category: 'drink', title: 'Napoje' },
];

export const MenuList = ({ items }: MenuListProps) => {
  if (items.length === 0) {
    return <Typography variant="body">Menu jest chwilowo niedostępne.</Typography>;
  }

  return (
    <div className="grid gap-12">
      {menuSections.map((section) => {
        const sectionItems = items.filter((item) => item.category === section.category);

        if (sectionItems.length === 0) {
          return null;
        }

        return (
          <section className="grid gap-5" key={section.category}>
            <div className="flex items-end justify-between gap-4 border-b border-ink/10 pb-3 dark:border-white/10">
              <Typography variant="h2">{section.title}</Typography>
              <span className="text-sm font-semibold text-clay dark:text-coral">
                {sectionItems.length} pozycji
              </span>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {sectionItems.map((item) => (
                <MenuItemCard item={item} key={item.id} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
