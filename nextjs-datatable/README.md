# Next.js DataTable

A comprehensive, feature-rich data table component built for Next.js with TypeScript and Tailwind CSS.

## Features

- ✅ **Sorting** - Click column headers to sort data
- ✅ **Search** - Global search across all columns
- ✅ **Pagination** - Navigate through large datasets
- ✅ **Row Selection** - Select individual or all rows
- ✅ **Custom Rendering** - Custom cell renderers for complex data
- ✅ **Responsive Design** - Mobile-friendly layout
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS** - Modern, customizable styling
- ✅ **Loading States** - Built-in loading indicators
- ✅ **Empty States** - Graceful handling of empty data

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Basic Usage

```tsx
import { DataTable } from '@/components/DataTable'
import { Column } from '@/types/datatable'

const columns: Column<User>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'email',
    label: 'Email',
    sortable: true,
  },
]

function MyComponent() {
  return (
    <DataTable
      data={users}
      columns={columns}
      searchable
      sortable
      pagination
    />
  )
}
```

### Advanced Usage

```tsx
const columns: Column<User>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    render: (value, row) => (
      <div className="flex items-center gap-3">
        <Avatar src={row.avatar} />
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-muted-foreground">{row.email}</div>
        </div>
      </div>
    ),
  },
  {
    key: 'status',
    label: 'Status',
    render: (value) => (
      <Badge variant={value === 'active' ? 'success' : 'secondary'}>
        {value}
      </Badge>
    ),
  },
]

function MyComponent() {
  const [selectedRows, setSelectedRows] = useState<User[]>([])

  return (
    <DataTable
      data={users}
      columns={columns}
      selectable
      searchable
      sortable
      pagination
      pageSize={10}
      onRowSelect={setSelectedRows}
      onRowClick={(row) => console.log('Row clicked:', row)}
      onSort={(sortConfig) => console.log('Sort:', sortConfig)}
      onSearch={(searchTerm) => console.log('Search:', searchTerm)}
    />
  )
}
```

## API Reference

### DataTable Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | - | Array of data to display |
| `columns` | `Column<T>[]` | - | Column configuration |
| `loading` | `boolean` | `false` | Show loading state |
| `sortable` | `boolean` | `true` | Enable sorting |
| `filterable` | `boolean` | `true` | Enable filtering |
| `searchable` | `boolean` | `true` | Enable search |
| `pagination` | `boolean` | `true` | Enable pagination |
| `pageSize` | `number` | `10` | Number of items per page |
| `selectable` | `boolean` | `false` | Enable row selection |
| `onSort` | `(config: SortConfig) => void` | - | Sort callback |
| `onFilter` | `(filters: FilterConfig[]) => void` | - | Filter callback |
| `onSearch` | `(term: string) => void` | - | Search callback |
| `onRowClick` | `(row: T) => void` | - | Row click callback |
| `onRowSelect` | `(rows: T[]) => void` | - | Row selection callback |

### Column Configuration

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `key` | `keyof T` | - | Data key for this column |
| `label` | `string` | - | Column header label |
| `sortable` | `boolean` | `true` | Enable sorting for this column |
| `filterable` | `boolean` | `true` | Enable filtering for this column |
| `render` | `(value: any, row: T) => ReactNode` | - | Custom cell renderer |
| `width` | `string` | - | Column width (CSS value) |
| `align` | `'left' \| 'center' \| 'right'` | `'left'` | Text alignment |

## Styling

The component uses Tailwind CSS for styling and includes a design system with CSS variables for easy theming. You can customize the appearance by modifying the CSS variables in `globals.css`.

## Examples

Check out the demo page at `/` to see the DataTable in action with different configurations and sample data.

## License

MIT