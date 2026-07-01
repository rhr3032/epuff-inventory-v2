'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2, XCircle, Scan as ScanIcon, RefreshCw, Clock } from 'lucide-react';

interface ScanResult {
  serialCode: string;
  sku: string;
  productName: string;
  batchId: string;
  status: 'valid' | 'invalid' | 'duplicate' | 'already_sold';
  timestamp: Date;
  message: string;
}

export default function ScanVerifyPage() {
  const [serialCode, setSerialCode] = useState('');
  const [scannedItems, setScannedItems] = useState<ScanResult[]>([]);
  const [lastScanResult, setLastScanResult] = useState<ScanResult | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  // Mock verification function
  const verifySerialCode = (code: string): ScanResult => {
    // Simulate verification logic
    const isDuplicate = scannedItems.some((item) => item.serialCode === code);

    if (isDuplicate) {
      return {
        serialCode: code,
        sku: 'PFK-PUFF-001',
        productName: 'Puffkin Classic',
        batchId: 'BATCH-2024-001',
        status: 'duplicate',
        timestamp: new Date(),
        message: 'Serial already scanned in this batch',
      };
    }

    // Mock valid serial
    if (code.startsWith('PFK-')) {
      const parts = code.split('-');
      return {
        serialCode: code,
        sku: 'PFK-PUFF-001',
        productName: 'Puffkin Classic',
        batchId: 'BATCH-2024-001',
        status: 'valid',
        timestamp: new Date(),
        message: 'Serial verified successfully',
      };
    }

    return {
      serialCode: code,
      sku: '',
      productName: '',
      batchId: '',
      status: 'invalid',
      timestamp: new Date(),
      message: 'Invalid serial format',
    };
  };

  const handleScan = () => {
    if (!serialCode.trim()) return;

    const result = verifySerialCode(serialCode);
    setLastScanResult(result);
    setScannedItems([result, ...scannedItems]);
    setSerialCode('');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'invalid':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'duplicate':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case 'already_sold':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return 'bg-emerald-50 border-emerald-200';
      case 'invalid':
        return 'bg-red-50 border-red-200';
      case 'duplicate':
        return 'bg-amber-50 border-amber-200';
      case 'already_sold':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  const stats = {
    totalScanned: scannedItems.length,
    valid: scannedItems.filter((s) => s.status === 'valid').length,
    invalid: scannedItems.filter((s) => s.status === 'invalid').length,
    duplicates: scannedItems.filter((s) => s.status === 'duplicate').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Scan & Verify</h1>
          <p className="text-slate-600 mt-1">Verify product serials through QR code scanning</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Scanned</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalScanned}</p>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <ScanIcon className="w-6 h-6 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Valid</p>
                <p className="text-3xl font-bold text-emerald-700 mt-1">{stats.valid}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Invalid</p>
                <p className="text-3xl font-bold text-red-700 mt-1">{stats.invalid}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Duplicates</p>
                <p className="text-3xl font-bold text-amber-700 mt-1">{stats.duplicates}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scan Input */}
      <Card>
        <CardHeader>
          <CardTitle>Serial Code Scanner</CardTitle>
          <CardDescription>Enter serial codes or scan QR codes to verify products</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter serial code (e.g., PFK-PUFF-001-20240615-00001-ABC)"
              className="flex-1 bg-white text-lg font-mono"
              value={serialCode}
              onChange={(e) => setSerialCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScan()}
              autoFocus
            />
            <Button onClick={handleScan} className="bg-emerald-600 hover:bg-emerald-700 gap-2">
              <ScanIcon className="w-4 h-4" />
              Verify
            </Button>
            <Button
              onClick={() => setIsCameraActive(!isCameraActive)}
              variant="outline"
              className="gap-2"
            >
              <ScanIcon className="w-4 h-4" />
              {isCameraActive ? 'Stop Camera' : 'Start Camera'}
            </Button>
          </div>

          {/* Last Scan Result */}
          {lastScanResult && (
            <div className={`p-4 border-2 rounded-lg flex items-start gap-4 ${getStatusColor(lastScanResult.status)}`}>
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(lastScanResult.status)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{lastScanResult.message}</h3>
                {lastScanResult.status === 'valid' && (
                  <div className="mt-3 space-y-1 text-sm">
                    <p><span className="font-medium text-slate-700">Serial:</span> {lastScanResult.serialCode}</p>
                    <p><span className="font-medium text-slate-700">Product:</span> {lastScanResult.productName}</p>
                    <p><span className="font-medium text-slate-700">SKU:</span> {lastScanResult.sku}</p>
                    <p><span className="font-medium text-slate-700">Batch:</span> {lastScanResult.batchId}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <Button
            onClick={() => {
              setScannedItems([]);
              setLastScanResult(null);
              setSerialCode('');
            }}
            variant="outline"
            className="w-full"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Clear Session
          </Button>
        </CardContent>
      </Card>

      {/* Scanned Items History */}
      {scannedItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Scan History</CardTitle>
            <CardDescription>All scanned serials in this session</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {scannedItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 border-l-4 rounded flex items-start gap-4 ${
                    item.status === 'valid'
                      ? 'border-l-emerald-600 bg-emerald-50'
                      : item.status === 'invalid'
                      ? 'border-l-red-600 bg-red-50'
                      : 'border-l-amber-600 bg-amber-50'
                  }`}
                >
                  <div className="flex-shrink-0 mt-1">{getStatusIcon(item.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-mono text-sm font-bold text-slate-900">{item.serialCode}</p>
                        {item.status === 'valid' && (
                          <>
                            <p className="text-sm text-slate-700 mt-1">{item.productName}</p>
                            <p className="text-xs text-slate-600">Batch: {item.batchId}</p>
                          </>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
