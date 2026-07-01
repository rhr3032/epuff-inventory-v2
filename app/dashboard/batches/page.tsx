'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Search, Barcode, Eye, Package, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';

// Mock batch data
const INITIAL_BATCHES = [
  {
    id: 'BATCH-2024-001',
    productSku: 'PFK-PUFF-001',
    productName: 'Puffkin Classic',
    batchDate: new Date('2024-06-15'),
    quantity: 500,
    serialized: 487,
    printed: 480,
    shipped: 425,
    status: 'In Progress',
    statusColor: 'bg-amber-100 text-amber-700',
  },
  {
    id: 'BATCH-2024-002',
    productSku: 'PFK-PUFF-002',
    productName: 'Puffkin Deluxe',
    batchDate: new Date('2024-06-10'),
    quantity: 1000,
    serialized: 1000,
    printed: 950,
    shipped: 900,
    status: 'Completed',
    statusColor: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 'BATCH-2024-003',
    productSku: 'PFK-PUFF-003',
    productName: 'Puffkin Mini',
    batchDate: new Date('2024-06-05'),
    quantity: 750,
    serialized: 750,
    printed: 750,
    shipped: 650,
    status: 'Completed',
    statusColor: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 'BATCH-2024-004',
    productSku: 'PFK-PUFF-001',
    productName: 'Puffkin Classic',
    batchDate: new Date('2024-05-28'),
    quantity: 600,
    serialized: 600,
    printed: 600,
    shipped: 580,
    status: 'Completed',
    statusColor: 'bg-emerald-100 text-emerald-700',
  },
];

export default function BatchesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [batches, setBatches] = useState(INITIAL_BATCHES);
  const [openViewBatch, setOpenViewBatch] = useState(false);
  const [openCreateBatch, setOpenCreateBatch] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<any>(null);
  const [formData, setFormData] = useState({
    productSku: '',
    productName: '',
    quantity: '',
  });

  const filteredBatches = batches.filter(
    (b) =>
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.productSku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateBatch = () => {
    if (!formData.productSku || !formData.productName || !formData.quantity) {
      toast.error('Please fill all fields');
      return;
    }

    const newBatch = {
      id: `BATCH-${new Date().getFullYear()}-${(batches.length + 1).toString().padStart(3, '0')}`,
      productSku: formData.productSku,
      productName: formData.productName,
      batchDate: new Date(),
      quantity: parseInt(formData.quantity),
      serialized: 0,
      printed: 0,
      shipped: 0,
      status: 'Created',
      statusColor: 'bg-blue-100 text-blue-700',
    };

    setBatches([newBatch, ...batches]);
    setFormData({ productSku: '', productName: '', quantity: '' });
    setOpenCreateBatch(false);
    toast.success('Batch created successfully!');
  };

  const handleStartSerialization = () => {
    if (!selectedBatch) return;
    const updatedBatch = {
      ...selectedBatch,
      serialized: Math.floor(selectedBatch.quantity * 0.8),
      status: 'Serializing',
      statusColor: 'bg-blue-100 text-blue-700',
    };
    setBatches(batches.map((b) => (b.id === selectedBatch.id ? updatedBatch : b)));
    setSelectedBatch(updatedBatch);
    toast.success('Serialization started!');
  };

  const handleCompleteSerialization = () => {
    if (!selectedBatch) return;
    const updatedBatch = {
      ...selectedBatch,
      serialized: selectedBatch.quantity,
      status: 'Serialized',
      statusColor: 'bg-purple-100 text-purple-700',
    };
    setBatches(batches.map((b) => (b.id === selectedBatch.id ? updatedBatch : b)));
    setSelectedBatch(updatedBatch);
    toast.success('Serialization completed!');
  };

  const handlePrint = () => {
    if (!selectedBatch) return;
    const updatedBatch = {
      ...selectedBatch,
      printed: selectedBatch.serialized,
      status: 'Printed',
      statusColor: 'bg-green-100 text-green-700',
    };
    setBatches(batches.map((b) => (b.id === selectedBatch.id ? updatedBatch : b)));
    setSelectedBatch(updatedBatch);
    toast.success('Labels printed!');
  };

  const handleViewBatch = (batch: any) => {
    setSelectedBatch(batch);
    setOpenViewBatch(true);
  };

  const getProgressPercentage = (batch: any) => {
    const steps = [batch.serialized > 0 ? 1 : 0, batch.printed > 0 ? 1 : 0, batch.shipped > 0 ? 1 : 0];
    return Math.round((steps.reduce((a, b) => a + b, 0) / 3) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Production Batches</h1>
          <p className="text-slate-600 mt-1">Track batch production, serialization, and fulfillment</p>
        </div>
        <Dialog open={openCreateBatch} onOpenChange={setOpenCreateBatch}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
              <Plus className="w-4 h-4" />
              Create Batch
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Batch</DialogTitle>
              <DialogDescription>Start a new production batch</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product SKU</label>
                <Input
                  placeholder="e.g., PFK-PUFF-001"
                  value={formData.productSku}
                  onChange={(e) => setFormData({ ...formData, productSku: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                <Input
                  placeholder="e.g., Puffkin Classic"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                <Input
                  type="number"
                  placeholder="Number of units"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                />
              </div>
              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setOpenCreateBatch(false)}>
                  Cancel
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleCreateBatch}>
                  Create Batch
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
        <Input
          placeholder="Search batches by ID, product name, or SKU..."
          className="pl-10 bg-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Batches Grid */}
      <div className="grid gap-4">
        {filteredBatches.map((batch) => (
          <Card key={batch.id} className="hover:shadow-md transition">
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{batch.productName}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${batch.statusColor}`}>
                        {batch.status}
                      </span>
                    </div>
                    <div className="flex gap-4 mt-2 text-sm text-slate-600">
                      <span className="font-mono text-emerald-600">Batch ID: {batch.id}</span>
                      <span>SKU: {batch.productSku}</span>
                      <span>Created: {formatDistanceToNow(batch.batchDate, { addSuffix: true })}</span>
                    </div>
                  </div>
                  <Dialog open={openViewBatch && selectedBatch?.id === batch.id} onOpenChange={setOpenViewBatch}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewBatch(batch)}
                        className="gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Batch Details</DialogTitle>
                      </DialogHeader>
                      {selectedBatch && (
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Batch ID</span>
                              <span className="font-mono font-bold">{selectedBatch.id}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Product</span>
                              <span className="font-medium">{selectedBatch.productName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">SKU</span>
                              <span className="font-mono">{selectedBatch.productSku}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Total Quantity</span>
                              <span className="font-bold">{selectedBatch.quantity} units</span>
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Production Progress</label>
                            <div className="space-y-2">
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Serialized</span>
                                  <span>
                                    {selectedBatch.serialized} / {selectedBatch.quantity}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                  <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{
                                      width: `${(selectedBatch.serialized / selectedBatch.quantity) * 100}%`,
                                    }}
                                  />
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Printed</span>
                                  <span>
                                    {selectedBatch.printed} / {selectedBatch.quantity}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                  <div
                                    className="bg-purple-600 h-2 rounded-full"
                                    style={{
                                      width: `${(selectedBatch.printed / selectedBatch.quantity) * 100}%`,
                                    }}
                                  />
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Shipped</span>
                                  <span>
                                    {selectedBatch.shipped} / {selectedBatch.quantity}
                                  </span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                  <div
                                    className="bg-emerald-600 h-2 rounded-full"
                                    style={{
                                      width: `${(selectedBatch.shipped / selectedBatch.quantity) * 100}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="space-y-2">
                            <Button
                              className="w-full bg-blue-600 hover:bg-blue-700"
                              onClick={handleStartSerialization}
                            >
                              Start Serialization
                            </Button>
                            <Button
                              className="w-full bg-purple-600 hover:bg-purple-700"
                              onClick={handleCompleteSerialization}
                            >
                              Complete Serialization
                            </Button>
                            <Button className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={handlePrint}>
                              Print Labels
                            </Button>
                            <Button variant="outline" className="w-full" onClick={() => setOpenViewBatch(false)}>
                              Close
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Progress Bars */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Serialized</span>
                    <span>
                      {batch.serialized} / {batch.quantity}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${(batch.serialized / batch.quantity) * 100}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-slate-600 mt-3">
                    <span>Printed</span>
                    <span>
                      {batch.printed} / {batch.quantity}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${(batch.printed / batch.quantity) * 100}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-slate-600 mt-3">
                    <span>Shipped</span>
                    <span>
                      {batch.shipped} / {batch.quantity}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-emerald-600 h-2 rounded-full transition-all"
                      style={{ width: `${(batch.shipped / batch.quantity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBatches.length === 0 && (
        <Card>
          <CardContent className="pt-8 pb-8">
            <div className="text-center">
              <Package className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="text-slate-600">No batches found matching your search</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
