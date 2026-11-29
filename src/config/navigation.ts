import GridViewIcon from '@mui/icons-material/GridView'
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import BarChartIcon from '@mui/icons-material/BarChart'
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined'

import type { SvgIconComponent } from '@mui/icons-material'
import type { UserRole } from '../types/auth'

interface NavigationItem {
  label: string
  path: string
  icon: SvgIconComponent
  roles: UserRole[]
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Warehouse Map',
    path: '/warehouse',
    icon: GridViewIcon,
    roles: ['ADMIN', 'AUDITOR', 'TECHNICIAN'],
  },
  {
    label: 'Shuttle Monitoring',
    path: '/shuttle',
    icon: PrecisionManufacturingIcon,
    roles: ['ADMIN', 'AUDITOR', 'TECHNICIAN'],
  },
  {
    label: 'Analytics',
    path: '/dashboard',
    icon: BarChartIcon,
    roles: ['ADMIN', 'AUDITOR'],
  },
  {
    label: 'User Management',
    path: '/users',
    icon: PeopleOutlinedIcon,
    roles: ['ADMIN'],
  },
]
