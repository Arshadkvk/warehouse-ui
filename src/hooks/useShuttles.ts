import { useQuery } from '@tanstack/react-query'

import { getShuttles } from '../api/warehouse'

export function useShuttles() {
  return useQuery({
    queryKey: ['shuttles'],
    queryFn: ({ signal }) => getShuttles(signal),
    refetchInterval: 3000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    staleTime: 0,
  })
}
