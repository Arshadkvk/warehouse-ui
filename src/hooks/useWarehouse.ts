import { useQuery } from '@tanstack/react-query'

import { getWarehouse } from '../api/warehouse'

export function useWarehouse() {
  return useQuery({
    queryKey: ['warehouse'],
    queryFn: ({ signal }) => getWarehouse(signal),
    refetchInterval: 3000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
}
