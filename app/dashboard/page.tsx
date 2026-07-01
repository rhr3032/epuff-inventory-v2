'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { Card } from '@/components/ui/card';
import {
  Package,
  Boxes,
  Barcode,
  ShoppingCart,
  AlertCircle,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Products',
      value: '14',
      icon: Package,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Stock Units',
      value: '2,847',
      icon: Boxes,
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      label: 'Serial Codes Generated',
      value: '5,234',
      icon: Barcode,
      color: 'from-purple-500 to-purple-600',
    },
    {
      label: 'Pending Orders',
      value: '23',
      icon: ShoppingCart,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-slate-600 mt-1">
          Here's what's happening with your inventory today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="p-6 border-0 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {stat.value}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6 border-0 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Batch BT-240629-001 completed
                </p>
                <p className="text-xs text-slate-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pb-3 border-b border-slate-200">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Order ORD-2024-001234 dispatched
                </p>
                <p className="text-xs text-slate-500">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  5,000 serial codes generated
                </p>
                <p className="text-xs text-slate-500">1 day ago</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Alerts */}
        <Card className="p-6 border-0 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Alerts</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-900">
                  2 batches expiring soon
                </p>
                <p className="text-xs text-yellow-700">
                  Expiry in less than 30 days
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">
                  3 orders pending allocation
                </p>
                <p className="text-xs text-blue-700">
                  Awaiting stock verification
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Help Section */}
      <Card className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-2">
          Getting Started
        </h2>
        <p className="text-sm text-emerald-800 mb-4">
          Explore the full system capabilities using the menu on the left. Start
          by creating products, managing batches, and generating serial codes.
        </p>
        <p className="text-xs text-emerald-700">
          <strong>Tip:</strong> The system enforces FIFO (First In, First Out)
          allocation for orders to ensure optimal inventory management.
        </p>
      </Card>
    </div>
  );
}
