'use client';

import { usePathname } from 'next/navigation';

const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/products': 'Products & Categories',
  '/batches': 'Batches',
  '/serialization': 'Serialization',
  '/labels': 'Label Printing',
  '/inventory': 'Inventory',
  '/orders': 'Orders',
  '/scan': 'Scan & Verify',
  '/packing': 'Packing',
  '/invoices': 'Invoices',
  '/returns': 'Returns',
  '/reports': 'Reports',
  '/users': 'User Management',
};

export function Topbar() {
  const pathname = usePathname();

  const segments = pathname.split('/').filter(Boolean);
  const pageTitle =
    breadcrumbMap[`/${segments[1]}`] ||
    segments[segments.length - 1]
      ?.split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ') ||
    'Dashboard';

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{pageTitle}</h2>
        <p className="text-xs text-slate-500">{pathname}</p>
      </div>
    </header>
  );
}
