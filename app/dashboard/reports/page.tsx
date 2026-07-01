'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, Users, Package, DollarSign, AlertTriangle } from 'lucide-react';

export default function ReportsPage() {
  const stats = [
    { label: 'Total Revenue', value: '₹2,47,250', trend: '+12.5%', color: 'emerald' },
    { label: 'Products Shipped', value: '2,475', trend: '+8.2%', color: 'blue' },
    { label: 'Active Orders', value: '42', trend: '+15%', color: 'purple' },
    { label: 'Counterfeits Blocked', value: '3', trend: '-2%', color: 'amber' },
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 180000, orders: 28, verified: 2400 },
    { month: 'Feb', revenue: 210000, orders: 35, verified: 2800 },
    { month: 'Mar', revenue: 195000, orders: 31, verified: 2650 },
    { month: 'Apr', revenue: 240000, orders: 42, verified: 3100 },
    { month: 'May', revenue: 265000, orders: 48, verified: 3450 },
    { month: 'Jun', revenue: 247250, orders: 45, verified: 3200 },
  ];

  const topProducts = [
    { name: 'Puffkin Classic', sales: 450, revenue: 54000 },
    { name: 'Puffkin Deluxe', sales: 320, revenue: 57600 },
    { name: 'Puffkin Mini', sales: 580, revenue: 40600 },
    { name: 'Puffkin Vanilla', sales: 280, revenue: 35000 },
    { name: 'Puffkin Chocolate', sales: 240, revenue: 44400 },
  ];

  const customerMetrics = {
    totalCustomers: 156,
    newThisMonth: 12,
    repeatCustomers: 98,
    avgOrderValue: 5850,
  };

  const verificationMetrics = {
    totalVerifications: 12840,
    genuineProducts: 12837,
    counterfeitsDetected: 3,
    fraudAttempts: 15,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Reports & Analytics</h1>
        <p className="text-slate-600 mt-1">System-wide performance and business intelligence</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  <p className={`text-xs font-semibold mt-2 ${
                    stat.trend.startsWith('+') ? 'text-emerald-600' : 'text-slate-600'
                  }`}>
                    {stat.trend} vs last month
                  </p>
                </div>
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  {stat.label.includes('Revenue') && <DollarSign className={`w-6 h-6 text-${stat.color}-600`} />}
                  {stat.label.includes('Shipped') && <Package className={`w-6 h-6 text-${stat.color}-600`} />}
                  {stat.label.includes('Orders') && <TrendingUp className={`w-6 h-6 text-${stat.color}-600`} />}
                  {stat.label.includes('Counterfeit') && <AlertTriangle className={`w-6 h-6 text-${stat.color}-600`} />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue & Orders Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
            <CardDescription>Revenue and order trends over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {monthlyData.map((month, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-900">{month.month}</span>
                    <span className="text-sm text-slate-600">{month.orders} orders</span>
                  </div>
                  <div className="flex gap-1">
                    <div
                      className="h-2 bg-emerald-500 rounded"
                      style={{ width: `${(month.revenue / 300000) * 100}%` }}
                    />
                    <div
                      className="h-2 bg-blue-500 rounded"
                      style={{ width: `${(month.verified / 4000) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>₹{(month.revenue / 1000).toFixed(0)}K revenue</span>
                    <span>{month.verified} verified</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Metrics</CardTitle>
            <CardDescription>Customer acquisition and retention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-600 font-medium">Total Customers</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{customerMetrics.totalCustomers}</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <p className="text-xs text-emerald-600 font-medium">New This Month</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1">+{customerMetrics.newThisMonth}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-600 font-medium">Repeat Customers</p>
              <p className="text-2xl font-bold text-blue-700 mt-1">{customerMetrics.repeatCustomers}</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="text-xs text-purple-600 font-medium">Avg Order Value</p>
              <p className="text-2xl font-bold text-purple-700 mt-1">₹{customerMetrics.avgOrderValue}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Products</CardTitle>
          <CardDescription>Sales volume and revenue by SKU</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Product</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Units Sold</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">Revenue</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, idx) => {
                  const totalRevenue = topProducts.reduce((sum, p) => sum + p.revenue, 0);
                  const percentage = ((product.revenue / totalRevenue) * 100).toFixed(1);
                  return (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                      <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
                      <td className="px-4 py-3 text-center text-slate-600">{product.sales}</td>
                      <td className="px-4 py-3 text-center font-semibold">₹{product.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-2 bg-slate-200 rounded">
                            <div
                              className="h-2 bg-emerald-500 rounded"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 w-12">{percentage}%</span>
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

      {/* Verification Security */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Verification Security</CardTitle>
            <CardDescription>Anti-counterfeiting effectiveness</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-emerald-900">Genuine Products Verified</span>
                <span className="text-2xl font-bold text-emerald-600">{verificationMetrics.genuineProducts}</span>
              </div>
              <div className="w-full h-2 bg-emerald-200 rounded">
                <div className="h-2 bg-emerald-600 rounded" style={{ width: '99.98%' }} />
              </div>
            </div>
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-red-900">Counterfeits Detected</span>
                <span className="text-2xl font-bold text-red-600">{verificationMetrics.counterfeitsDetected}</span>
              </div>
              <div className="w-full h-2 bg-red-200 rounded">
                <div className="h-2 bg-red-600 rounded" style={{ width: '0.02%' }} />
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-amber-900">Fraud Attempts Blocked</span>
                <span className="text-2xl font-bold text-amber-600">{verificationMetrics.fraudAttempts}</span>
              </div>
              <p className="text-xs text-amber-700 mt-2">
                Duplicate scans, invalid formats, and suspicious patterns detected and logged
              </p>
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Operational metrics and performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">API Response Time</p>
              <p className="text-3xl font-bold text-blue-600">145 ms</p>
              <p className="text-xs text-blue-700 mt-1">Average response time for requests</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm font-medium text-purple-900 mb-2">System Uptime</p>
              <p className="text-3xl font-bold text-purple-600">99.98%</p>
              <p className="text-xs text-purple-700 mt-1">Last 30 days availability</p>
            </div>
            <div className="p-4 bg-slate-100 rounded-lg">
              <p className="text-sm font-medium text-slate-900 mb-2">Daily Active Users</p>
              <p className="text-3xl font-bold text-slate-700">24</p>
              <p className="text-xs text-slate-700 mt-1">Across all roles and regions</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
