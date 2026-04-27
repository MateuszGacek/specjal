import { useQuery } from '@tanstack/react-query';

import { getMenu } from '@/features/menu/api';

export const menuQueryKey = ['menu'] as const;

export const useMenu = () => {
  return useQuery({
    queryKey: menuQueryKey,
    queryFn: getMenu,
  });
};
