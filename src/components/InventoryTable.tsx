import {
  Box, Card, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material'

import type { InventoryItem } from '../types/dashboard'

interface InventoryTableProps {
  inventory: InventoryItem[]
  totalQuantity: number
}

export default function InventoryTable({ inventory, totalQuantity }: InventoryTableProps) {
  return (
    <Card variant="outlined">
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Current inventory
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {inventory.length} stored pallets · {totalQuantity.toLocaleString()} total units
        </Typography>
      </Box>
      <TableContainer>
        <Table size="small" aria-label="Current inventory" sx={{ minWidth: 700 }}>
          <TableHead sx={{ bgcolor: '#F8FAFC' }}>
            <TableRow>
              <TableCell>Location</TableCell>
              <TableCell>Pallet number</TableCell>
              <TableCell>Barcode</TableCell>
              <TableCell>Product</TableCell>
              <TableCell align="right">Quantity</TableCell>
              <TableCell>Loaded at</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id} hover>
                <TableCell><Chip label={item.location} size="small" variant="outlined" /></TableCell>
                <TableCell>{item.pallet_number}</TableCell>
                <TableCell>{item.barcode}</TableCell>
                <TableCell>{item.product_name}</TableCell>
                <TableCell align="right">{item.quantity}</TableCell>
                <TableCell>{new Date(item.loaded_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
            {inventory.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  No pallets currently stored.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}
