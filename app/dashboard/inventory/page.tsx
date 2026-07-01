'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Boxes, AlertTriangle, TrendingUp, Package } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/mock/products';

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLowStock, setFilterLowStock] = useState(false);
  const [products] = useState(MOCK_PRODUCTS);

  const filteredProducts = products.filter(
    (p) =>
      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (!filterLowStock || p.currentStock <= 50)
  );

  const getInventoryStats = () => {
    const stats = {
      totalSKUs: products.length,
      totalUnits: products.reduce((sum, p) => sum + p.currentStock, 0),
      lowStockSKUs: products.filter((p) => p.currentStock <= 50).length,
      outOfStock: products.filter((p) => p.currentStock === 0).length,
      totalValue: products.reduce((sum, p) => sum + p.currentStock * p.unitPrice, 0),
    };
    return stats;
  };

  const stats = getInventoryStats();

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-700' };
    if (quantity <= 20) return { label: 'Critical', color: 'bg-red-100 text-red-700' };
    if (quantity <= 50) return { label: 'Low', color: 'bg-amber-100 text-amber-700' };
    if (quantity <= 100) return { label: 'Medium', color: 'bg-blue-100 text-blue-700' };
    return { label: 'Good', color: 'bg-emerald-100 text-emerald-700' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-600 mt-1">Real-time stock levels and inventory tracking</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">Sync Stock Levels</Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total SKUs</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalSKUs}</p>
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
                <p className="text-slate-600 text-sm font-medium">Total Units</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalUnits.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Boxes className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Low Stock</p>
                <p className="text-3xl font-bold text-amber-700 mt-1">{stats.lowStockSKUs}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Out of Stock</p>
                <p className="text-3xl font-bold text-red-700 mt-1">{stats.outOfStock}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Stock Value</p>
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
            placeholder="Search by product name or SKU..."
            className="pl-10 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setFilterLowStock(!filterLowStock)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
            filterLowStock
              ? 'bg-amber-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {filterLowStock ? '✓ Low Stock Only' : 'Show All'}
        </button>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels</CardTitle>
          <CardDescription>Current inventory by SKU and category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">SKU</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Product Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Category</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Current Stock</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Min. Level</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Stock Value</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product, idx) => {
                  const status = getStockStatus(product.currentStock);
                  const stockValue = product.currentStock * product.unitPrice;
                  return (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs font-bold text-emerald-600">{product.sku}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{product.name}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{product.category}</td>
                      <td className="px-4 py-3 text-center">
                        <p className="font-bold text-slate-900">{product.currentStock}</p>
                        <p className="text-xs text-slate-500">units</p>
                      </td>
                      <td className="px-4 py-3 text-center text-slate-600">{product.minimumStockLevel}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center font-semibold">₹{stockValue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold hover:bg-blue-200 transition">
                          Adjust
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
