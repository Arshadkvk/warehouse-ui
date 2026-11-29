export interface Pallet {
  id: number
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
  loaded_at: string
  unloaded_at: string | null
}

export interface StorageLocation {
  id: number
  code: string
  row: number
  column: string
  is_transfer_point: boolean
  is_occupied: boolean
  current_pallet: Pallet | null
}

export interface WarehouseResponse {
  capacity: number
  occupied: number
  free: number
  locations: StorageLocation[]
}

export interface LoadPalletRequest {
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
  destination: string
}

export interface UnloadPalletRequest {
  location: string
  pallet_id: number
}

export interface WarehouseOperationResponse {
  message: string
  location: StorageLocation
}

export interface Shuttle {
  identifier: string
  status: 'IDLE' | 'BUSY' | 'OFFLINE'
  battery_percentage: number
}
