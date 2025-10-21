export interface User {
  id: number
  name: string
  email: string
  role: 'Admin' | 'User' | 'Manager'
  status: 'Active' | 'Inactive' | 'Pending'
  lastLogin: string
  createdAt: string
  salary: number
  department: string
  avatar?: string
}

export interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  status: 'In Stock' | 'Out of Stock' | 'Low Stock'
  createdAt: string
  rating: number
  description: string
}

export const sampleUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-01-15T10:30:00Z',
    createdAt: '2023-06-15T09:00:00Z',
    salary: 75000,
    department: 'Engineering',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Manager',
    status: 'Active',
    lastLogin: '2024-01-14T16:45:00Z',
    createdAt: '2023-08-22T14:30:00Z',
    salary: 85000,
    department: 'Marketing',
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'User',
    status: 'Inactive',
    lastLogin: '2024-01-10T08:15:00Z',
    createdAt: '2023-11-03T11:20:00Z',
    salary: 55000,
    department: 'Sales',
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    role: 'User',
    status: 'Pending',
    lastLogin: '2024-01-12T13:22:00Z',
    createdAt: '2023-12-01T16:45:00Z',
    salary: 60000,
    department: 'HR',
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@example.com',
    role: 'Manager',
    status: 'Active',
    lastLogin: '2024-01-15T09:30:00Z',
    createdAt: '2023-07-10T08:00:00Z',
    salary: 90000,
    department: 'Engineering',
  },
  {
    id: 6,
    name: 'Lisa Davis',
    email: 'lisa.davis@example.com',
    role: 'User',
    status: 'Active',
    lastLogin: '2024-01-14T12:15:00Z',
    createdAt: '2023-09-18T10:30:00Z',
    salary: 48000,
    department: 'Support',
  },
  {
    id: 7,
    name: 'Robert Miller',
    email: 'robert.miller@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-01-15T11:45:00Z',
    createdAt: '2023-05-20T14:15:00Z',
    salary: 95000,
    department: 'IT',
  },
  {
    id: 8,
    name: 'Emily Garcia',
    email: 'emily.garcia@example.com',
    role: 'User',
    status: 'Inactive',
    lastLogin: '2024-01-08T15:30:00Z',
    createdAt: '2023-10-12T09:45:00Z',
    salary: 52000,
    department: 'Finance',
  },
  {
    id: 9,
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    role: 'Manager',
    status: 'Active',
    lastLogin: '2024-01-15T14:20:00Z',
    createdAt: '2023-04-05T13:30:00Z',
    salary: 88000,
    department: 'Operations',
  },
  {
    id: 10,
    name: 'Amanda Taylor',
    email: 'amanda.taylor@example.com',
    role: 'User',
    status: 'Pending',
    lastLogin: '2024-01-13T10:15:00Z',
    createdAt: '2023-12-15T11:00:00Z',
    salary: 45000,
    department: 'Customer Service',
  },
]

export const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    stock: 25,
    status: 'In Stock',
    createdAt: '2023-12-01T10:00:00Z',
    rating: 4.5,
    description: 'High-quality wireless headphones with noise cancellation',
  },
  {
    id: 2,
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 49.99,
    stock: 0,
    status: 'Out of Stock',
    createdAt: '2023-11-15T14:30:00Z',
    rating: 4.2,
    description: 'Adjustable aluminum laptop stand for better ergonomics',
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 129.99,
    stock: 3,
    status: 'Low Stock',
    createdAt: '2023-10-20T09:15:00Z',
    rating: 4.8,
    description: 'RGB mechanical keyboard with Cherry MX switches',
  },
  {
    id: 4,
    name: 'Office Chair',
    category: 'Furniture',
    price: 299.99,
    stock: 12,
    status: 'In Stock',
    createdAt: '2023-09-10T16:45:00Z',
    rating: 4.3,
    description: 'Ergonomic office chair with lumbar support',
  },
  {
    id: 5,
    name: 'Monitor 27"',
    category: 'Electronics',
    price: 399.99,
    stock: 8,
    status: 'In Stock',
    createdAt: '2023-08-25T11:20:00Z',
    rating: 4.6,
    description: '4K Ultra HD monitor with HDR support',
  },
  {
    id: 6,
    name: 'Desk Lamp',
    category: 'Accessories',
    price: 79.99,
    stock: 0,
    status: 'Out of Stock',
    createdAt: '2023-07-30T13:10:00Z',
    rating: 4.1,
    description: 'LED desk lamp with adjustable brightness',
  },
  {
    id: 7,
    name: 'Webcam HD',
    category: 'Electronics',
    price: 89.99,
    stock: 15,
    status: 'In Stock',
    createdAt: '2023-06-15T08:30:00Z',
    rating: 4.4,
    description: '1080p HD webcam with built-in microphone',
  },
  {
    id: 8,
    name: 'Mouse Pad',
    category: 'Accessories',
    price: 19.99,
    stock: 2,
    status: 'Low Stock',
    createdAt: '2023-05-20T12:00:00Z',
    rating: 3.9,
    description: 'Large gaming mouse pad with RGB lighting',
  },
  {
    id: 9,
    name: 'Standing Desk',
    category: 'Furniture',
    price: 599.99,
    stock: 5,
    status: 'In Stock',
    createdAt: '2023-04-10T15:45:00Z',
    rating: 4.7,
    description: 'Electric standing desk with memory presets',
  },
  {
    id: 10,
    name: 'USB Hub',
    category: 'Accessories',
    price: 34.99,
    stock: 20,
    status: 'In Stock',
    createdAt: '2023-03-05T10:15:00Z',
    rating: 4.0,
    description: '7-port USB 3.0 hub with power adapter',
  },
]