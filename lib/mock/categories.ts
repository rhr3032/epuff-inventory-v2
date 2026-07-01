import { Category } from '@/types';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Cartridge',
    code: 'CART',
    level: 0,
    status: 'active',
    createdAt: new Date('2024-01-01'),
    children: [
      {
        id: 'cat-2',
        name: 'Ice',
        code: 'ICE',
        parentId: 'cat-1',
        level: 1,
        status: 'active',
        createdAt: new Date('2024-01-05'),
        children: [
          {
            id: 'cat-5',
            name: 'Mango Ice',
            code: 'MGO',
            parentId: 'cat-2',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
          {
            id: 'cat-6',
            name: 'Mint Ice',
            code: 'MNT',
            parentId: 'cat-2',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
        ],
      },
      {
        id: 'cat-3',
        name: 'Tobacco',
        code: 'TOB',
        parentId: 'cat-1',
        level: 1,
        status: 'active',
        createdAt: new Date('2024-01-05'),
        children: [
          {
            id: 'cat-7',
            name: 'Mint Tobacco',
            code: 'MNT-TOB',
            parentId: 'cat-3',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
          {
            id: 'cat-8',
            name: 'Sweet Tobacco',
            code: 'SWT-TOB',
            parentId: 'cat-3',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
        ],
      },
      {
        id: 'cat-4',
        name: 'Dessert',
        code: 'DES',
        parentId: 'cat-1',
        level: 1,
        status: 'active',
        createdAt: new Date('2024-01-05'),
        children: [
          {
            id: 'cat-9',
            name: 'Vanilla Dessert',
            code: 'VAN',
            parentId: 'cat-4',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
          {
            id: 'cat-10',
            name: 'Chocolate Dessert',
            code: 'CHO',
            parentId: 'cat-4',
            level: 2,
            status: 'active',
            createdAt: new Date('2024-01-10'),
          },
        ],
      },
    ],
  },
  {
    id: 'cat-11',
    name: 'Liquid',
    code: 'LIQ',
    level: 0,
    status: 'active',
    createdAt: new Date('2024-01-01'),
    children: [
      {
        id: 'cat-12',
        name: 'E-Liquid',
        code: 'ELIQ',
        parentId: 'cat-11',
        level: 1,
        status: 'active',
        createdAt: new Date('2024-01-05'),
      },
    ],
  },
];

export const mockCategoriesFlatList: Category[] = mockCategories.flatMap(cat => [
  cat,
  ...(cat.children || []).flatMap(subcat => [
    subcat,
    ...(subcat.children || []),
  ]),
]);
