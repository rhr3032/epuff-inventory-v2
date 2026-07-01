// ============================================================================
// AUTH & USER
// ============================================================================

export type UserRole = 'admin' | 'production_operator' | 'warehouse_staff';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  createdAt: Date;
}

export interface AuthContext {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// ============================================================================
// PRODUCTS & CATEGORIES
// ============================================================================

export interface Category {
  id: string;
  name: string;
  code: string;
  parentId?: string;
  level: number;
  children?: Category[];
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface SKU {
  id: string;
  categoryId: string;
  name: string;
  flavor?: string;
  strength?: string;
  size: string;
  variant?: string;
  skuCode: string;
  status: 'active' | 'inactive';
  createdAt: Date;
}

// ============================================================================
// BATCHES & SERIALIZATION
// ============================================================================

export interface Batch {
  id: string;
  batchId: string;
  skuId: string;
  productionDate: Date;
  expiryDate: Date;
  quantity: number;
  status: 'draft' | 'active' | 'completed' | 'expired';
  createdAt: Date;
}

export interface Serial {
  id: string;
  serialCode: string;
  batchId: string;
  skuId: string;
  qrData: string;
  status: 'available' | 'reserved' | 'sold' | 'delivered' | 'returned';
  checksum: string;
  createdAt: Date;
}

// ============================================================================
// ORDERS & ORDER ITEMS
// ============================================================================

export interface OrderItem {
  id: string;
  skuId: string;
  skuCode: string;
  productName: string;
  requestedQty: number;
  allocatedQty: number;
  allocatedBatches?: OrderBatchAllocation[];
}

export interface OrderBatchAllocation {
  batchId: string;
  serialIds: string[];
  qty: number;
  batchDate: Date;
}

export interface Order {
  id: string;
  orderNo: string;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  customerAddress: string;
  customerGSTIN?: string;
  items: OrderItem[];
  status: 'pending' | 'allocated' | 'scanning' | 'scanned' | 'packing' | 'dispatched' | 'delivered' | 'cancelled';
  totalAmount: number;
  createdAt: Date;
  deliveryDate?: Date;
}

// ============================================================================
// INVENTORY
// ============================================================================

export type InventoryStatus = 'produced' | 'in_stock' | 'reserved' | 'picked' | 'sold' | 'delivered' | 'returned';

export interface InventoryStatusChange {
  status: InventoryStatus;
  timestamp: Date;
  notes?: string;
}

export interface InventoryUnit {
  id: string;
  serialId: string;
  skuId: string;
  batchId: string;
  currentStatus: InventoryStatus;
  statusHistory: InventoryStatusChange[];
  location?: string;
}

// ============================================================================
// SCANNING & VERIFICATION
// ============================================================================

export interface ScanResult {
  serialCode: string;
  isValid: boolean;
  status: 'accepted' | 'rejected';
  reason?: string;
  serialId?: string;
  skuId?: string;
  batchId?: string;
  timestamp: Date;
  details?: {
    checksumValid?: boolean;
    existsInSystem?: boolean;
    matchesSKU?: boolean;
    notAlreadySold?: boolean;
    notDuplicated?: boolean;
  };
}

export interface ScanSession {
  id: string;
  orderId: string;
  items: OrderItem[];
  results: ScanResult[];
  acceptedCount: number;
  rejectedCount: number;
  startTime: Date;
  endTime?: Date;
  status: 'in_progress' | 'completed';
}

// ============================================================================
// INVOICES
// ============================================================================

export interface Invoice {
  id: string;
  invoiceNo: string;
  orderId: string;
  orderNo: string;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  customerAddress: string;
  customerGSTIN?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  cgst: number;
  sgst: number;
  totalAmount: number;
  invoiceQRHash: string;
  createdAt: Date;
}

// ============================================================================
// RETURNS
// ============================================================================

export interface Return {
  id: string;
  returnId: string;
  serialId: string;
  orderId: string;
  orderNo: string;
  customerName: string;
  reason: 'not_as_expected' | 'wrong_item' | 'damaged' | 'taste' | 'other';
  condition: 'good' | 'damaged' | 'used';
  remarks: string;
  status: 'initiated' | 'received' | 'inspected' | 'restocked' | 'scrapped';
  createdAt: Date;
}

// ============================================================================
// REPORTS
// ============================================================================

export interface DailyStats {
  date: Date;
  produced: number;
  sold: number;
  delivered: number;
  returned: number;
}

export interface BatchStats {
  batchId: string;
  produced: number;
  inStock: number;
  reserved: number;
  sold: number;
  delivered: number;
  returned: number;
}

// ============================================================================
// UI STATE
// ============================================================================

export interface UIState {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}
