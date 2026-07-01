'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { useUIStore } from '@/lib/stores/uiStore';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Package,
  Layers,
  Barcode,
  Tags,
  ShoppingCart,
  Boxes,
  Scan,
  Truck,
  FileText,
  RotateCcw,
  BarChart3,
  Users,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout, isAdmin, isProductionOperator, isWarehouseStaff } =
    useAuth();
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  if (!user) return null;

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  const menuItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin', 'production_operator', 'warehouse_staff'],
    },
    {
      label: 'Products & Categories',
      href: '/dashboard/products',
      icon: Package,
      roles: ['admin', 'production_operator'],
    },
    {
      label: 'Batches',
      href: '/dashboard/batches',
      icon: Layers,
      roles: ['admin', 'production_operator'],
    },
    {
      label: 'Serialization',
      href: '/dashboard/serialization',
      icon: Barcode,
      roles: ['admin', 'production_operator'],
    },
    {
      label: 'Label Printing',
      href: '/dashboard/labels',
      icon: Tags,
      roles: ['admin', 'production_operator'],
    },
    {
      label: 'Inventory',
      href: '/dashboard/inventory',
      icon: Boxes,
      roles: ['admin', 'warehouse_staff'],
    },
    {
      label: 'Orders',
      href: '/dashboard/orders',
      icon: ShoppingCart,
      roles: ['admin', 'warehouse_staff'],
    },
    {
      label: 'Scan & Verify',
      href: '/dashboard/scan',
      icon: Scan,
      roles: ['warehouse_staff'],
    },
    {
      label: 'Packing',
      href: '/dashboard/packing',
      icon: Truck,
      roles: ['warehouse_staff'],
    },
    {
      label: 'Invoices',
      href: '/dashboard/invoices',
      icon: FileText,
      roles: ['admin', 'warehouse_staff'],
    },
    {
      label: 'Returns',
      href: '/dashboard/returns',
      icon: RotateCcw,
      roles: ['admin', 'warehouse_staff'],
    },
    {
      label: 'Reports',
      href: '/dashboard/reports',
      icon: BarChart3,
      roles: ['admin'],
    },
    {
      label: 'User Management',
      href: '/dashboard/users',
      icon: Users,
      roles: ['admin'],
    },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-900 text-white w-64 z-40 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">PFK</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Puffkin SIOVS</h1>
              <p className="text-xs text-slate-400">v1.0</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="border-t border-slate-800 p-4 space-y-3">
          <div className="px-2">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="text-sm font-semibold text-white truncate">
              {user.name}
            </p>
            <p className="text-xs text-slate-400 capitalize">
              {user.role.replace('_', ' ')}
            </p>
          </div>
          <Button
            onClick={() => {
              logout();
              window.location.href = '/login';
            }}
            variant="outline"
            className="w-full text-slate-300 border-slate-700 hover:bg-slate-800"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
