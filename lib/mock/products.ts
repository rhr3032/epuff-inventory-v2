export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minimumStockLevel: number;
  isActive: boolean;
  createdAt: Date;
}

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Puffkins',
    description: 'Premium puffed snack collection',
  },
  {
    id: 'cat-2',
    name: 'Classic Range',
    description: 'Original puffkin flavors',
  },
  {
    id: 'cat-3',
    name: 'Deluxe Range',
    description: 'Premium quality puffkins',
  },
  {
    id: 'cat-4',
    name: 'Mini Range',
    description: 'Smaller portion puffkins',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'PFK-PUFF-001',
    name: 'Puffkin Classic',
    category: 'Classic Range',
    unitPrice: 120.0,
    currentStock: 245,
    minimumStockLevel: 50,
    isActive: true,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-2',
    sku: 'PFK-PUFF-002',
    name: 'Puffkin Deluxe',
    category: 'Deluxe Range',
    unitPrice: 180.0,
    currentStock: 89,
    minimumStockLevel: 30,
    isActive: true,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-3',
    sku: 'PFK-PUFF-003',
    name: 'Puffkin Mini',
    category: 'Mini Range',
    unitPrice: 70.0,
    currentStock: 12,
    minimumStockLevel: 20,
    isActive: true,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: 'prod-4',
    sku: 'PFK-PUFF-004',
    name: 'Puffkin XL',
    category: 'Puffkins',
    unitPrice: 250.0,
    currentStock: 0,
    minimumStockLevel: 25,
    isActive: false,
    createdAt: new Date('2024-02-01'),
  },
  {
    id: 'prod-5',
    sku: 'PFK-PUFF-005',
    name: 'Puffkin Vanilla',
    category: 'Classic Range',
    unitPrice: 125.0,
    currentStock: 156,
    minimumStockLevel: 40,
    isActive: true,
    createdAt: new Date('2024-02-10'),
  },
  {
    id: 'prod-6',
    sku: 'PFK-PUFF-006',
    name: 'Puffkin Chocolate',
    category: 'Deluxe Range',
    unitPrice: 185.0,
    currentStock: 78,
    minimumStockLevel: 30,
    isActive: true,
    createdAt: new Date('2024-02-15'),
  },
];
