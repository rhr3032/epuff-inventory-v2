import { User } from '@/types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'admin@puffkin.com',
    name: 'Admin User',
    role: 'admin',
    active: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'user-2',
    email: 'operator@puffkin.com',
    name: 'Production Operator',
    role: 'production_operator',
    active: true,
    createdAt: new Date('2024-01-05'),
  },
  {
    id: 'user-3',
    email: 'warehouse@puffkin.com',
    name: 'Warehouse Staff',
    role: 'warehouse_staff',
    active: true,
    createdAt: new Date('2024-01-05'),
  },
  {
    id: 'user-4',
    email: 'operator2@puffkin.com',
    name: 'Production Operator 2',
    role: 'production_operator',
    active: true,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'user-5',
    email: 'warehouse2@puffkin.com',
    name: 'Warehouse Staff 2',
    role: 'warehouse_staff',
    active: true,
    createdAt: new Date('2024-01-10'),
  },
];

// Demo credentials (in a real app, never store passwords!)
export const DEMO_CREDENTIALS = {
  admin: { email: 'admin@puffkin.com', password: 'admin123' },
  production: { email: 'operator@puffkin.com', password: 'operator123' },
  warehouse: { email: 'warehouse@puffkin.com', password: 'warehouse123' },
};
