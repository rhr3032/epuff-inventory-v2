'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';

interface VerificationResult {
  valid: boolean;
  serialCode: string;
  productName: string;
  productSku: string;
  batchId: string;
  mfgDate: string;
  status: 'genuine' | 'counterfeit' | 'already_sold' | 'unknown';
  message: string;
}

export default function VerifyPage() {
  const [serialCode, setSerialCode] = useState('');
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async () => {
    if (!serialCode.trim()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock verification logic
    const isValid = serialCode.startsWith('PFK-');
    const isDuplicate = Math.random() > 0.8; // 20% chance of being already sold

    if (!isValid) {
      setResult({
        valid: false,
        serialCode,
        productName: '',
        productSku: '',
        batchId: '',
        mfgDate: '',
        status: 'unknown',
        message: 'Serial code format is invalid. Please check and try again.',
      });
    } else if (isDuplicate) {
      setResult({
        valid: false,
        serialCode,
        productName: 'Puffkin Classic',
        productSku: 'PFK-PUFF-001',
        batchId: 'BATCH-2024-001',
        mfgDate: '2024-06-15',
        status: 'already_sold',
        message: 'This product has already been sold and registered.',
      });
    } else {
      setResult({
        valid: true,
        serialCode,
        productName: 'Puffkin Classic',
        productSku: 'PFK-PUFF-001',
        batchId: 'BATCH-2024-001',
        mfgDate: '2024-06-15',
        status: 'genuine',
        message: 'Product is genuine and has not been previously sold.',
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white font-bold text-2xl">PFK</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Puffkin Verify</h1>
          <p className="text-slate-300">Authenticate your Puffkin products instantly</p>
        </div>

        {/* Main Card */}
        <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white">Product Authentication</CardTitle>
            <CardDescription className="text-slate-400">
              Enter your serial code to verify authenticity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Serial Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Serial Code</label>
              <Input
                placeholder="e.g., PFK-PUFF-001-20240615-00001-ABC"
                className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                value={serialCode}
                onChange={(e) => setSerialCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                disabled={isLoading}
              />
              <p className="text-xs text-slate-400">
                Look for the serial code on your product label or packaging
              </p>
            </div>

            {/* Verify Button */}
            <Button
              onClick={handleVerify}
              disabled={!serialCode.trim() || isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Product'
              )}
            </Button>

            {/* Result */}
            {result && (
              <div
                className={`p-4 rounded-lg border-2 space-y-4 ${
                  result.valid
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                {/* Status Icon and Message */}
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {result.valid ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : result.status === 'already_sold' ? (
                      <AlertCircle className="w-6 h-6 text-amber-400" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                  <div>
                    <h3 className={`font-semibold text-lg ${result.valid ? 'text-emerald-300' : 'text-red-300'}`}>
                      {result.valid ? '✓ Genuine Product' : 'Authentication Failed'}
                    </h3>
                    <p className="text-slate-300 text-sm mt-1">{result.message}</p>
                  </div>
                </div>

                {/* Product Details */}
                {result.valid && (
                  <div className="bg-slate-700/30 rounded p-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Product:</span>
                      <span className="text-slate-100 font-medium">{result.productName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">SKU:</span>
                      <span className="text-slate-100 font-mono text-xs">{result.productSku}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Batch ID:</span>
                      <span className="text-slate-100 font-mono text-xs">{result.batchId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Manufactured:</span>
                      <span className="text-slate-100">{result.mfgDate}</span>
                    </div>
                  </div>
                )}

                {/* Try Another Button */}
                <Button
                  onClick={() => {
                    setResult(null);
                    setSerialCode('');
                  }}
                  variant="outline"
                  className="w-full border-slate-600 text-slate-300 hover:bg-slate-700/50"
                >
                  Verify Another
                </Button>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-slate-700/30 rounded p-4 space-y-2 text-sm text-slate-300">
              <p className="font-medium text-slate-200">How to find your serial code:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Check the product label or sticker</li>
                <li>Look for the QR code on packaging</li>
                <li>Scan the QR code with your phone</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs mt-6">
          Puffkin SIOVS • Serial Number Verification System
        </p>
      </div>
    </div>
  );
}
