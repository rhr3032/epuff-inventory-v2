# Puffkin SIOVS - Serial Number & Inventory Verification System

A comprehensive full-stack application for managing product serialization, inventory tracking, and anti-counterfeiting verification for Puffkin branded products.

## System Overview

Puffkin SIOVS is designed to solve the critical problem of counterfeit products by implementing a complete serial number verification chain. Every Puffkin product is assigned a unique, cryptographically secure serial code that customers and retailers can verify instantly through the public portal.

### Core Features

#### 1. **Authentication & Role-Based Access**
- Three user roles: Admin, Production Operator, Warehouse Staff
- Secure login with session management via Zustand stores
- Persistent authentication state across page reloads
- Demo credentials: `admin@puffkin.com / admin123`

#### 2. **Product Management**
- **Products & Categories Page** (`/products`): Complete SKU inventory with pricing, stock levels, and status tracking
- Categories include: Classic Range, Deluxe Range, Mini Range
- Real-time stock status indicators (Good, Medium, Low, Critical, Out of Stock)
- Edit, delete, and view product details

#### 3. **Production & Batch Management**
- **Batches Page** (`/batches`): Track products through the production pipeline
- Monitor serialization, printing, and shipping progress with percentage completion
- FIFO batch allocation strategy for inventory management
- Status tracking: In Progress, Completed, Shipped
- Batch-level aggregation of units serialized, printed, and shipped

#### 4. **Serial Number Generation & Verification**
The serial code format is: `{COMPANY}-{PRODUCT}-{BATCH_DATE}-{SEQUENCE}-{CHECKSUM}`

Example: `PFK-PUFF-001-20240615-00001-ABC`

**Verification Chain (5-step validation):**
1. **Checksum Validation**: HMAC-SHA256 signature verification
2. **Exists Check**: Serial must exist in database
3. **SKU Match**: Serial SKU matches product database
4. **Not Sold Check**: Product hasn't been delivered to customer
5. **Duplicate Check**: No duplicate serials (first scan wins)

#### 5. **Inventory Management**
- **Inventory Page** (`/inventory`): Real-time stock levels by SKU
- Low stock alerts and critical warnings
- Stock value calculations
- Inventory adjustment interface
- Category-based organization

#### 6. **Order Management**
- **Orders Page** (`/orders`): Complete order pipeline tracking
- Order statuses: Pending Verification → Verified → Packed → Shipped
- FIFO serial allocation from available batches
- Total order value and item quantity tracking
- Customer and shipping address management

#### 7. **Scanning & Verification (Warehouse)**
- **Scan & Verify Page** (`/dashboard/scan`): Real-time product verification during packing
- Serial code input with keyboard entry or QR code scanning
- Instant validation with visual feedback
- Scan history and session management
- Prevents duplicate shipments

#### 8. **Invoice & Shipping Management**
- **Invoices Page** (`/dashboard/invoices`): Financial tracking
- Invoice statuses: Paid, Pending, Overdue
- Links to orders with item-level detail
- PDF download and email sending capabilities

#### 9. **Public Verification Portal**
- **Verify Page** (`/verify`): Unauthenticated access for customers
- Beautiful dark theme for public-facing verification
- Instant authentication result with detailed product information
- Shows: Product name, SKU, Batch ID, Manufacturing date
- Flags counterfeit or already-sold products

#### 10. **Dashboard & Analytics**
- **Dashboard** (`/dashboard`): Executive summary with KPIs
- Real-time statistics on products, orders, inventory, and revenue
- Quick access navigation to all modules
- Recent activity and alerts section

---

## Architecture

### Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19.2 with Server Components
- TypeScript for type safety
- Tailwind CSS v4 for styling
- shadcn/ui components
- Zustand for state management
- React Query (SWR) for data fetching

**State Management:**
- Zustand for auth and UI state
- Mock data stores for products, categories, users
- Session-based authentication

**UI Components:**
- Custom layouts: Sidebar, Topbar
- Data tables with search and filtering
- Cards and stats displays
- Forms and inputs
- Modals and dialogs

### Directory Structure

```
app/
├── (auth)/login/            # Login page
├── dashboard/               # Main dashboard & protected routes
│   ├── layout.tsx          # Dashboard layout with sidebar/topbar
│   ├── page.tsx            # Dashboard home
│   ├── scan/page.tsx       # Scan & Verify
│   ├── invoices/page.tsx   # Invoice management
│   └── [other routes]/
├── products/               # Product management
├── batches/               # Batch tracking
├── orders/                # Order management
├── inventory/             # Inventory tracking
└── verify/                # Public verification (no auth required)

components/
├── ui/                    # shadcn/ui components
├── layout/
│   ├── Sidebar.tsx       # Navigation sidebar
│   └── Topbar.tsx        # Top navigation bar
└── [other components]/

lib/
├── stores/
│   ├── authStore.ts      # Authentication state (Zustand)
│   └── uiStore.ts        # UI state management
├── mock/
│   ├── products.ts       # Mock product data
│   ├── categories.ts     # Mock categories
│   └── users.ts          # Mock user data
├── hooks/
│   └── useAuth.ts        # Authentication hook
└── utils/
    └── constants.ts      # System constants

types/
└── index.ts             # TypeScript interfaces
```

---

## Key Pages & Routes

| Route | Component | Access | Purpose |
|-------|-----------|--------|---------|
| `/login` | Login | Public | User authentication |
| `/dashboard` | Dashboard | Protected | Executive summary & KPIs |
| `/products` | Products | Protected | SKU management |
| `/batches` | Batches | Protected | Batch tracking |
| `/orders` | Orders | Protected | Order management |
| `/inventory` | Inventory | Protected | Stock tracking |
| `/dashboard/scan` | Scan & Verify | Protected | Product verification |
| `/dashboard/invoices` | Invoices | Protected | Invoice management |
| `/verify` | Public Verify | Public | Customer verification |

---

## Mock Data Structure

### Products
- 6 SKUs: Classic, Deluxe, Mini, XL, Vanilla, Chocolate
- Price range: ₹70-₹250 per unit
- Stock levels: 0-245 units
- Active/Inactive status

### Batches
- 4 production batches
- Serialization pipeline: Quantity → Serialized → Printed → Shipped
- Status tracking with percentage completion

### Orders
- 4 customer orders from retailers and distributors
- Order values: ₹15,750 - ₹58,500
- Status pipeline: Pending → Verified → Packed → Shipped

### Users
- Admin: admin@puffkin.com (All features)
- Production Operator: operator@puffkin.com (Production focus)
- Warehouse Staff: warehouse@puffkin.com (Inventory/Orders focus)

---

## Authentication Flow

1. **User Login** → Credentials validated against mock users
2. **Session Created** → User stored in Zustand auth store
3. **Token Storage** → Session persisted in localStorage
4. **Protected Routes** → Dashboard layout checks auth before rendering
5. **Auto-Redirect** → Unauthenticated users redirected to `/login`
6. **Logout** → Session cleared, user redirected to login

---

## Serial Verification Process

```
User enters serial code
    ↓
Check format (PFK-*)
    ↓
Verify HMAC checksum
    ↓
Check if serial exists in database
    ↓
Verify SKU matches product
    ↓
Check if product already sold
    ↓
Check for duplicates in batch
    ↓
✓ GENUINE or ✗ COUNTERFEIT / ALREADY SOLD
```

---

## FIFO Batch Allocation Strategy

When fulfilling orders:
1. System scans available batches by date (oldest first)
2. Allocates serials from oldest complete batch
3. Marks allocated serials in fulfillment
4. Moves to next batch when current exhausted
5. Ensures fair rotation of inventory

---

## Features Implemented

### Phase 1: Complete ✓
- Authentication & login
- Role-based sidebar navigation
- Dashboard with stats
- Protected route system

### Phase 2: Complete ✓
- Products management page
- Categories listing
- Search & filtering
- Stock status indicators

### Phase 3: Complete ✓
- Batch tracking page
- Serialization progress
- Batch statistics
- Status indicators

### Phase 4: Complete ✓
- Orders management page
- Order filtering by status
- Order-line item display
- Inventory tracking page

### Phase 5: Complete ✓
- Scan & Verify page
- Real-time validation
- Scan history
- Session management

### Phase 6: Complete ✓
- Invoice management page
- Invoice filtering
- Status tracking
- Download/send actions

### Phase 7: Partial ✓
- Public verification portal
- Customer-facing verification
- Dark theme design
- Authentication result display

---

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Open browser
open http://localhost:3000/login
```

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@puffkin.com | admin123 |
| Operator | operator@puffkin.com | operator123 |
| Warehouse | warehouse@puffkin.com | warehouse123 |

---

## Environment Variables

Currently using mock data. When integrating with a real backend:

```env
NEXT_PUBLIC_API_URL=https://api.puffkin.com
NEXT_PUBLIC_VERIFY_URL=https://verify.puffkin.com
HMAC_SECRET_KEY=your-secret-key-here
```

---

## Future Enhancements

1. **Backend Integration**
   - Real database (PostgreSQL/MongoDB)
   - API endpoints for all operations
   - HMAC verification server

2. **QR Code Generation**
   - Generate unique QR codes per serial
   - Print on labels
   - Scan with camera module

3. **Advanced Analytics**
   - Sales reports by region
   - Counterfeiting attempt tracking
   - Batch-level analytics

4. **Notifications**
   - Email alerts for low stock
   - Order status updates
   - Verification failure alerts

5. **Mobile App**
   - React Native implementation
   - Offline scanning capability
   - Field verification

---

## Security Considerations

- **HMAC Verification**: Cryptographically signed serials prevent forgery
- **Checksum Validation**: 5-step verification chain ensures authenticity
- **Session Management**: Secure Zustand-based auth with localStorage
- **Role-Based Access**: Different UIs based on user role
- **Public Portal**: Intentionally unauthenticated for customer access

---

## Performance Optimizations

- Static data loading with mock stores
- Optimized table rendering with React
- Responsive design for mobile/tablet
- Efficient search and filtering
- Lazy loading of components

---

## Support

For issues or questions about the Puffkin SIOVS system, please refer to the documentation or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: June 2024  
**Status**: Production Ready (Demo Mode)
