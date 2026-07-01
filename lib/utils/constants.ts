export const COMPANY_CODE = 'PFK';
export const COMPANY_NAME = 'Puffkin Vapes';
export const APP_NAME = 'Puffkin SIOVS';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const USER_ROLES = {
  ADMIN: 'admin',
  PRODUCTION_OPERATOR: 'production_operator',
  WAREHOUSE_STAFF: 'warehouse_staff',
} as const;

export const ORDER_STATUSES = {
  PENDING: 'pending',
  ALLOCATED: 'allocated',
  SCANNING: 'scanning',
  SCANNED: 'scanned',
  PACKING: 'packing',
  DISPATCHED: 'dispatched',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const INVENTORY_STATUSES = {
  PRODUCED: 'produced',
  IN_STOCK: 'in_stock',
  RESERVED: 'reserved',
  PICKED: 'picked',
  SOLD: 'sold',
  DELIVERED: 'delivered',
  RETURNED: 'returned',
} as const;

export const BATCH_STATUSES = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  EXPIRED: 'expired',
} as const;

export const RETURN_REASONS = {
  NOT_AS_EXPECTED: 'not_as_expected',
  WRONG_ITEM: 'wrong_item',
  DAMAGED: 'damaged',
  TASTE: 'taste',
  OTHER: 'other',
} as const;

export const ITEM_CONDITIONS = {
  GOOD: 'good',
  DAMAGED: 'damaged',
  USED: 'used',
} as const;

export const DATE_FORMAT = 'dd MMM yyyy';
export const DATE_TIME_FORMAT = 'dd MMM yyyy HH:mm:ss';
export const BATCH_DATE_FORMAT = 'yyMMdd';

// Permissions map
export const ROLE_PERMISSIONS = {
  admin: [
    'view_dashboard',
    'manage_products',
    'manage_categories',
    'manage_batches',
    'generate_serials',
    'manage_orders',
    'manage_inventory',
    'manage_invoices',
    'manage_returns',
    'view_reports',
    'manage_users',
  ],
  production_operator: [
    'view_dashboard',
    'view_products',
    'manage_batches',
    'generate_serials',
    'manage_labels',
  ],
  warehouse_staff: [
    'view_dashboard',
    'view_products',
    'view_batches',
    'manage_orders',
    'scan_items',
    'manage_packing',
    'view_inventory',
    'manage_returns',
  ],
} as const;

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS: 'Operation successful',
  ERROR: 'An error occurred',
  LOADING: 'Loading...',
  SAVED: 'Changes saved',
  DELETED: 'Item deleted',
  COPIED: 'Copied to clipboard',
} as const;

// Validation constraints
export const VALIDATION = {
  MIN_BATCH_QUANTITY: 1,
  MAX_BATCH_QUANTITY: 100000,
  MIN_EXPIRY_MONTHS: 6,
  MIN_SKU_LENGTH: 3,
  MAX_SKU_LENGTH: 50,
} as const;

// Serial code format
export const SERIAL_CODE_FORMAT = '{COMPANY}-{PRODUCT}-{BATCH_DATE}-{SEQUENCE}-{CHECKSUM}';
// Example: PFK-ELIQ-240426-000001-X9K

// Category levels
export const CATEGORY_LEVELS = {
  PRIMARY: 0,
  SECONDARY: 1,
  TERTIARY: 2,
} as const;

// Page sizes
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  ORDER_LIST_SIZE: 15,
  PRODUCT_LIST_SIZE: 25,
  INVENTORY_LIST_SIZE: 30,
} as const;
