'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Download, Eye, Send, FileText } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const MOCK_INVOICES = [
  {
    id: 'INV-2024-0001',
    orderId: 'ORD-2024-0001',
    customerName: 'Retail Store A',
    amount: 15750.00,
    date: new Date('2024-06-20'),
    dueDate: new Date('2024-07-05'),
    status: 'Paid',
    statusColor: 'bg-emerald-100 text-emerald-700',
    items: 150,
  },
  {
    id: 'INV-2024-0002',
    orderId: 'ORD-2024-0002',
    customerName: 'Online Shop B',
    amount: 24000.00,
    date: new Date('2024-06-18'),
    dueDate: new Date('2024-07-03'),
    status: 'Paid',
    statusColor: 'bg-emerald-100 text-emerald-700',
    items: 200,
  },
  {
    id: 'INV-2024-0003',
    orderId: 'ORD-2024-0003',
    customerName: 'Corporate Gift C',
    amount: 35000.00,
    date: new Date('2024-06-15'),
    dueDate: new Date('2024-06-30'),
    status: 'Pending',
    statusColor: 'bg-amber-100 text-amber-700',
    items: 500,
  },
  {
    id: 'INV-2024-0004',
    orderId: 'ORD-2024-0004',
    customerName: 'Distributor D',
    amount: 58500.00,
    date: new Date('2024-06-12'),
    dueDate: new Date('2024-07-12'),
    status: 'Overdue',
    statusColor: 'bg-red-100 text-red-700',
    items: 550,
  },
];

export default function InvoicesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [invoices] = useState(MOCK_INVOICES);

  const filteredInvoices = invoices.filter(
    (i) =>
      (i.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.customerName.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === 'All' || i.status === filterStatus)
  );

  const getStats = () => ({
    total: invoices.length,
    paid: invoices.filter((i) => i.status === 'Paid').length,
    pending: invoices.filter((i) => i.status === 'Pending').length,
    overdue: invoices.filter((i) => i.status === 'Overdue').length,
    totalAmount: invoices.reduce((sum, i) => sum + i.amount, 0),
  });

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Invoices</h1>
          <p className="text-slate-600 mt-1">Manage and track all customer invoices</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Invoices</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Paid</p>
                <p className="text-3xl font-bold text-emerald-700 mt-1">{stats.paid}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-blue-700 mt-1">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Overdue</p>
                <p className="text-3xl font-bold text-red-700 mt-1">{stats.overdue}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Value</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">₹{(stats.totalAmount / 100000).toFixed(1)}L</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-600" />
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
            placeholder="Search invoices..."
            className="pl-10 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Paid', 'Pending', 'Overdue'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Invoice ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Customer</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Items</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Amount</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Due Date</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Status</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice, idx) => (
                  <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs font-bold text-emerald-600">{invoice.id}</span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{invoice.customerName}</td>
                    <td className="px-4 py-3 text-center text-slate-600">{invoice.items}</td>
                    <td className="px-4 py-3 text-center font-semibold">₹{invoice.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-slate-600 text-xs">
                      {formatDistanceToNow(invoice.date, { addSuffix: true })}
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">{invoice.dueDate.toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${invoice.statusColor}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button className="p-2 hover:bg-slate-100 rounded" title="View">
                          <Eye className="w-4 h-4 text-slate-600" />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded" title="Download">
                          <Download className="w-4 h-4 text-blue-600" />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded" title="Send">
                          <Send className="w-4 h-4 text-emerald-600" />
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
    </div>
  );
}
