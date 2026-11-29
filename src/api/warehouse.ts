import api from './client'

import type {
  LoadPalletRequest,
  Shuttle,
  UnloadPalletRequest,
  WarehouseOperationResponse,
  WarehouseResponse,
} from '../types/warehouse'

export async function getWarehouse(
  signal?: AbortSignal,
): Promise<WarehouseResponse> {
  const response = await api.get<WarehouseResponse>(
    '/api/warehouse/locations/',
    { signal },
  )

  return response.data
}

export async function loadPallet(
  data: LoadPalletRequest,
): Promise<WarehouseOperationResponse> {
  const response = await api.post<WarehouseOperationResponse>(
    '/api/warehouse/load/',
    data,
  )

  return response.data
}

export async function unloadPallet(
  data: UnloadPalletRequest,
): Promise<WarehouseOperationResponse> {
  const response = await api.post<WarehouseOperationResponse>(
    '/api/warehouse/unload/',
    data,
  )

  return response.data
}

export async function getShuttles(signal?: AbortSignal): Promise<Shuttle[]> {
  const response = await api.get<Shuttle[]>('/api/warehouse/shuttles/', { signal })

  return response.data
}
