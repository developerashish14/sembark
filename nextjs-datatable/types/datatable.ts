export interface Column<T> {
  key: keyof T
  label: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: T) => React.ReactNode
  width?: string
  align?: 'left' | 'center' | 'right'
}

export interface SortConfig {
  key: string
  direction: 'asc' | 'desc'
}

export interface FilterConfig {
  key: string
  value: string
  operator: 'contains' | 'equals' | 'startsWith' | 'endsWith'
}

export interface PaginationConfig {
  page: number
  pageSize: number
  total: number
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  sortable?: boolean
  filterable?: boolean
  searchable?: boolean
  pagination?: boolean
  pageSize?: number
  onSort?: (sortConfig: SortConfig) => void
  onFilter?: (filters: FilterConfig[]) => void
  onSearch?: (searchTerm: string) => void
  onRowClick?: (row: T) => void
  onRowSelect?: (selectedRows: T[]) => void
  selectable?: boolean
  className?: string
}