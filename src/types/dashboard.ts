export interface DashboardSummary {
  capacity: number
  occupied: number
  free: number
  utilization_percentage: number
  total_quantity: number
}

export interface OccupancyHistory {
  date: string
  occupied: number | null
  free: number | null
}

export interface InventoryItem {
  id: number
  location: string
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
  loaded_at: string
}

export interface RecentOperation {
  id: number
  operation_type: 'LOAD' | 'UNLOAD'
  pallet_number: string
  location: string
  performed_by: string
  created_at: string
}

export interface DashboardResponse {
  summary: DashboardSummary
  history: OccupancyHistory[]
  inventory: InventoryItem[]
  recent_operations: RecentOperation[]
}
