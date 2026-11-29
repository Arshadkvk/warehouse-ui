import { useQuery } from '@tanstack/react-query'

import { getShuttle } from '../api/warehouse'

export function useShuttle() {
  return useQuery({
    queryKey: ['shuttle'],
    queryFn: ({ signal }) => getShuttle(signal),
    refetchInterval: 3000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    staleTime: 0,
  })
}
