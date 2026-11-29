import { useMutation, useQueryClient } from '@tanstack/react-query'

import { loadPallet, unloadPallet } from '../api/warehouse'

export function useLoadPallet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: loadPallet,
    retry: false,
    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['warehouse'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
      ])
    },
  })
}

export function useUnloadPallet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: unloadPallet,
    retry: false,
    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['warehouse'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
      ])
    },
  })
}
