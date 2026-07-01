'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Search, Eye, Package, TrendingUp, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock orders data
const MOCK_ORDERS = [
  {
    id: 'ORD-2024-0001',
    customerName: 'Retail Store A',
    email: 'store-a@retail.com',
    items: [
      { sku: 'PFK-PUFF-001', name: 'Puffkin Classic', quantity: 100 },
      { sku: 'PFK-PUFF-002', name: 'Puffkin Deluxe', quantity: 50 },
    ],
    totalAmount: 15750.00,
    orderDate: new Date('2024-06-20'),
    status: 'Pending Verification',
    statusColor: 'bg-amber-100 text-amber-700',
    allocationStatus: 'Allocated',
    shippingAddress: '123 Main St, Delhi, India',
  },
  {
    id: 'ORD-2024-0002',
    customerName: 'Online Shop B',
    email: 'orders@shopb.com',
    items: [
      { sku: 'PFK-PUFF-001', name: 'Puffkin Classic', quantity: 200 },
    ],
    totalAmount: 24000.00,
    orderDate: new Date('2024-06-18'),
    status: 'Verified',
    statusColor: 'bg-blue-100 text-blue-700',
    allocationStatus: 'Allocated',
    shippingAddress: '456 Market Rd, Bangalore, India',
  },
  {
    id: 'ORD-2024-0003',
    customerName: 'Corporate Gift C',
    email: 'gifts@corp.com',
    items: [
      { sku: 'PFK-PUFF-003', name: 'Puffkin Mini', quantity: 500 },
    ],
    totalAmount: 35000.00,
    orderDate: new Date('2024-06-15'),
    status: 'Packed',
    statusColor: 'bg-purple-100 text-purple-700',
    allocationStatus: 'Allocated',
    shippingAddress: '789 Business Park, Mumbai, India',
  },
  {
    id: 'ORD-2024-0004',
    customerName: 'Distributor D',
    email: 'supply@distd.com',
    items: [
      { sku: 'PFK-PUFF-001', name: 'Puffkin Classic', quantity: 300 },
      { sku: 'PFK-PUFF-002', name: 'Puffkin Deluxe', quantity: 150 },
      { sku: 'PFK-PUFF-003', name: 'Puffkin Mini', quantity: 100 },
    ],
    totalAmount: 58500.00,
    orderDate: new Date('2024-06-12'),
    status: 'Shipped',
    statusColor: 'bg-emerald-100 text-emerald-700',
    allocationStatus: 'Allocated',
    shippingAddress: '101 Trade Zone, Hyderabad, India',
  },
];

const ORDER_STATUSES = ['All', 'Pending Verification', 'Verified', 'Packed', 'Shipped'];

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [orders] = useState(MOCK_ORDERS);

  const filteredOrders = orders.filter(
    (o) =>
      (o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === 'All' || o.status === filterStatus)
  );

  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'Pending Verification').length,
      verified: orders.filter((o) => o.status === 'Verified').length,
      packed: orders.filter((o) => o.status === 'Packed').length,
      shipped: orders.filter((o) => o.status === 'Shipped').length,
      totalValue: orders.reduce((sum, o) => sum + o.totalAmount, 0),
    };
    return stats;
  };

  const stats = getOrderStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Orders Management</h1>
          <p className="text-slate-600 mt-1">Track and manage customer orders throughout the fulfillment pipeline</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
          <Plus className="w-4 h-4" />
          New Order
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Orders</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-amber-700 mt-1">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Verified</p>
                <p className="text-3xl font-bold text-blue-700 mt-1">{stats.verified}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Packed/Shipped</p>
                <p className="text-3xl font-bold text-emerald-700 mt-1">{stats.packed + stats.shipped}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Value</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">₹{(stats.totalValue / 100000).toFixed(1)}L</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search orders by ID, customer, or email..."
            className="pl-10 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {ORDER_STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>Customer orders with verification and allocation status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Order ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Customer</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Items</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Amount</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Allocation</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, idx) => (
                  <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs font-bold text-emerald-600">{order.id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-slate-900">{order.customerName}</p>
                        <p className="text-xs text-slate-500">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">
                      <div className="space-y-1">
                        {order.items.slice(0, 2).map((item, i) => (
                          <div key={i}>
                            {item.name} (x{item.quantity})
                          </div>
                        ))}
                        {order.items.length > 2 && <div>+{order.items.length - 2} more</div>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-semibold">₹{order.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-slate-600 text-xs">
                      {formatDistanceToNow(order.orderDate, { addSuffix: true })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                        {order.allocationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                        <Eye className="w-4 h-4 text-slate-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
