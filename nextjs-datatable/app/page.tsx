'use client'

import { useState, useMemo } from 'react'
import { DataTable } from '@/components/DataTable'
import { Button } from '@/components/ui/button'
import { formatDate, formatCurrency } from '@/lib/utils'
import { sampleUsers, sampleProducts, User, Product } from '@/lib/data'
import { Column } from '@/types/datatable'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'users' | 'products'>('users')
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])

  // User columns configuration
  const userColumns: Column<User>[] = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
            {row.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground">{row.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'Admin' ? 'bg-red-100 text-red-800' :
          value === 'Manager' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'Active' ? 'bg-green-100 text-green-800' :
          value === 'Inactive' ? 'bg-red-100 text-red-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'department',
      label: 'Department',
      sortable: true,
    },
    {
      key: 'salary',
      label: 'Salary',
      sortable: true,
      align: 'right',
      render: (value) => formatCurrency(value),
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      sortable: true,
      render: (value) => formatDate(value),
    },
  ]

  // Product columns configuration
  const productColumns: Column<Product>[] = [
    {
      key: 'name',
      label: 'Product',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-muted-foreground">{row.description}</div>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Category',
      sortable: true,
      render: (value) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {value}
        </span>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      align: 'right',
      render: (value) => formatCurrency(value),
    },
    {
      key: 'stock',
      label: 'Stock',
      sortable: true,
      align: 'center',
      render: (value, row) => (
        <div className="text-center">
          <div className="font-medium">{value}</div>
          <div className={`text-xs ${
            row.status === 'Out of Stock' ? 'text-red-600' :
            row.status === 'Low Stock' ? 'text-yellow-600' :
            'text-green-600'
          }`}>
            {row.status}
          </div>
        </div>
      ),
    },
    {
      key: 'rating',
      label: 'Rating',
      sortable: true,
      align: 'center',
      render: (value) => (
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-medium">{value}</span>
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (value) => formatDate(value),
    },
  ]

  const handleUserSelect = (selectedRows: User[]) => {
    setSelectedUsers(selectedRows)
  }

  const handleUserRowClick = (row: User) => {
    console.log('User clicked:', row)
  }

  const handleProductRowClick = (row: Product) => {
    console.log('Product clicked:', row)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Next.js DataTable Demo
          </h1>
          <p className="text-muted-foreground">
            A comprehensive data table implementation with sorting, filtering, pagination, and more.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-6">
          <Button
            variant={activeTab === 'users' ? 'default' : 'outline'}
            onClick={() => setActiveTab('users')}
          >
            Users ({sampleUsers.length})
          </Button>
          <Button
            variant={activeTab === 'products' ? 'default' : 'outline'}
            onClick={() => setActiveTab('products')}
          >
            Products ({sampleProducts.length})
          </Button>
        </div>

        {/* Selected Users Info */}
        {activeTab === 'users' && selectedUsers.length > 0 && (
          <div className="mb-4 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-2">Selected Users ({selectedUsers.length})</h3>
            <div className="flex flex-wrap gap-2">
              {selectedUsers.map((user) => (
                <span
                  key={user.id}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                >
                  {user.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* DataTable */}
        {activeTab === 'users' ? (
          <DataTable
            data={sampleUsers}
            columns={userColumns}
            selectable
            searchable
            filterable
            sortable
            pagination
            pageSize={5}
            onRowSelect={handleUserSelect}
            onRowClick={handleUserRowClick}
            className="border rounded-lg p-4"
          />
        ) : (
          <DataTable
            data={sampleProducts}
            columns={productColumns}
            searchable
            filterable
            sortable
            pagination
            pageSize={5}
            onRowClick={handleProductRowClick}
            className="border rounded-lg p-4"
          />
        )}

        {/* Features List */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Sorting</h3>
            <p className="text-sm text-muted-foreground">
              Click column headers to sort data in ascending or descending order.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Search</h3>
            <p className="text-sm text-muted-foreground">
              Global search across all columns with real-time filtering.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Pagination</h3>
            <p className="text-sm text-muted-foreground">
              Navigate through large datasets with configurable page sizes.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Row Selection</h3>
            <p className="text-sm text-muted-foreground">
              Select individual rows or all rows with checkboxes.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Custom Rendering</h3>
            <p className="text-sm text-muted-foreground">
              Custom cell renderers for complex data display and formatting.
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Responsive Design</h3>
            <p className="text-sm text-muted-foreground">
              Mobile-friendly design that works on all screen sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}