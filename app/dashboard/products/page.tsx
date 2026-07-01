'use client';

import { useState } from 'react';
import { useAuthStore } from '@/lib/stores/authStore';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mock/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Search, Edit2, Trash2, Eye, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { user } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [categories] = useState(MOCK_CATEGORIES);
  const [openAddProduct, setOpenAddProduct] = useState(false);
  const [openViewProduct, setOpenViewProduct] = useState(false);
  const [openEditProduct, setOpenEditProduct] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    unitPrice: '',
    currentStock: '',
  });

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = () => {
    if (!formData.name || !formData.sku || !formData.category) {
      toast.error('Please fill all required fields');
      return;
    }
    const newProduct = {
      id: Date.now(),
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      unitPrice: parseFloat(formData.unitPrice) || 0,
      currentStock: parseInt(formData.currentStock) || 0,
      isActive: true,
    };
    setProducts([...products, newProduct]);
    setFormData({ name: '', sku: '', category: '', unitPrice: '', currentStock: '' });
    setOpenAddProduct(false);
    toast.success('Product added successfully!');
  };

  const handleDeleteProduct = (idx: number) => {
    setProducts(products.filter((_, i) => i !== idx));
    toast.success('Product deleted successfully!');
  };

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      sku: product.sku,
      category: product.category,
      unitPrice: product.unitPrice.toString(),
      currentStock: product.currentStock.toString(),
    });
    setOpenEditProduct(true);
  };

  const handleSaveEdit = () => {
    if (!formData.name || !formData.sku) {
      toast.error('Please fill all required fields');
      return;
    }
    setProducts(
      products.map((p) =>
        p.id === selectedProduct.id
          ? {
              ...p,
              name: formData.name,
              sku: formData.sku,
              category: formData.category,
              unitPrice: parseFloat(formData.unitPrice) || 0,
              currentStock: parseInt(formData.currentStock) || 0,
            }
          : p
      )
    );
    setOpenEditProduct(false);
    setFormData({ name: '', sku: '', category: '', unitPrice: '', currentStock: '' });
    toast.success('Product updated successfully!');
  };

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setOpenViewProduct(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products & Categories</h1>
          <p className="text-slate-600 mt-1">Manage your SKUs and product categories</p>
        </div>
        <Dialog open={openAddProduct} onOpenChange={setOpenAddProduct}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>Create a new product SKU in the inventory system</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                <Input
                  placeholder="Enter product name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">SKU</label>
                <Input
                  placeholder="e.g., PUFF-001"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select
                  className="w-full px-3 py-2 border border-slate-300 rounded-md"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Unit Price (₹)</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={formData.unitPrice}
                    onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Initial Stock</label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.currentStock}
                    onChange={(e) => setFormData({ ...formData, currentStock: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setOpenAddProduct(false)}>
                  Cancel
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleAddProduct}>
                  Add Product
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
            activeTab === 'products'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Products ({filteredProducts.length})
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
            activeTab === 'categories'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Categories ({filteredCategories.length})
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
        <Input
          placeholder={activeTab === 'products' ? 'Search products by name or SKU...' : 'Search categories...'}
          className="pl-10 bg-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Products Table */}
      {activeTab === 'products' && (
        <Card>
          <CardHeader>
            <CardTitle>All Products</CardTitle>
            <CardDescription>Complete inventory of all SKUs in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">SKU</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Product Name</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Category</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Unit Price</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Stock</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                      <td className="px-4 py-3 font-mono text-xs font-bold text-emerald-600">{product.sku}</td>
                      <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
                      <td className="px-4 py-3 text-slate-600">{product.category}</td>
                      <td className="px-4 py-3 text-center text-slate-900">₹{product.unitPrice.toFixed(2)}</td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.currentStock > 50
                              ? 'bg-emerald-100 text-emerald-700'
                              : product.currentStock > 10
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {product.currentStock} units
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleViewProduct(product)}
                            className="p-2 hover:bg-slate-100 rounded-lg transition"
                            title="View details"
                          >
                            <Eye className="w-4 h-4 text-slate-600" />
                          </button>
                          <Dialog open={openEditProduct && selectedProduct?.id === product.id} onOpenChange={setOpenEditProduct}>
                            <DialogTrigger asChild>
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="p-2 hover:bg-slate-100 rounded-lg transition"
                                title="Edit"
                              >
                                <Edit2 className="w-4 h-4 text-blue-600" />
                              </button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Edit Product</DialogTitle>
                                <DialogDescription>Update product information</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                                  <Input
                                    placeholder="Enter product name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-slate-700 mb-1">SKU</label>
                                  <Input
                                    placeholder="e.g., PUFF-001"
                                    value={formData.sku}
                                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Unit Price (₹)</label>
                                    <Input
                                      type="number"
                                      placeholder="0.00"
                                      value={formData.unitPrice}
                                      onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Current Stock</label>
                                    <Input
                                      type="number"
                                      placeholder="0"
                                      value={formData.currentStock}
                                      onChange={(e) => setFormData({ ...formData, currentStock: e.target.value })}
                                    />
                                  </div>
                                </div>
                                <div className="flex gap-2 justify-end pt-4">
                                  <Button variant="outline" onClick={() => setOpenEditProduct(false)}>
                                    Cancel
                                  </Button>
                                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleSaveEdit}>
                                    Save Changes
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <button
                            onClick={() => handleDeleteProduct(idx)}
                            className="p-2 hover:bg-slate-100 rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Product Details Modal */}
      <Dialog open={openViewProduct} onOpenChange={setOpenViewProduct}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
            <DialogDescription>View complete product information</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">SKU</label>
                  <p className="text-slate-600 font-mono">{selectedProduct.sku}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Status</label>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                    {selectedProduct.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Product Name</label>
                <p className="text-slate-600">{selectedProduct.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Category</label>
                  <p className="text-slate-600">{selectedProduct.category}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Unit Price</label>
                  <p className="text-slate-600">₹{selectedProduct.unitPrice.toFixed(2)}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Current Stock</label>
                <p className="text-slate-600">{selectedProduct.currentStock} units</p>
              </div>
              <Button className="w-full" variant="outline" onClick={() => setOpenViewProduct(false)}>
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Categories Table */}
      {activeTab === 'categories' && (
        <Card>
          <CardHeader>
            <CardTitle>Product Categories</CardTitle>
            <CardDescription>Manage product category groupings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Category Name</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Description</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Product Count</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((category, idx) => {
                    const productCount = products.filter((p) => p.category === category.name).length;
                    return (
                      <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                        <td className="px-4 py-3 font-medium text-slate-900">{category.name}</td>
                        <td className="px-4 py-3 text-slate-600">{category.description}</td>
                        <td className="px-4 py-3 text-center font-semibold text-slate-900">{productCount}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                            Active
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex justify-center gap-2">
                            <button className="p-2 hover:bg-slate-100 rounded-lg transition" onClick={() => toast.info('Edit functionality coming soon')}>
                              <Edit2 className="w-4 h-4 text-blue-600" />
                            </button>
                            <button className="p-2 hover:bg-slate-100 rounded-lg transition" onClick={() => toast.info('Delete functionality coming soon')}>
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
