'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/authStore';
import { DEMO_CREDENTIALS } from '@/lib/mock/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = (role: keyof typeof DEMO_CREDENTIALS) => {
    const cred = DEMO_CREDENTIALS[role];
    setEmail(cred.email);
    setPassword(cred.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-lg border-0">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg mb-4">
              <span className="text-white font-bold text-xl">PFK</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Puffkin SIOVS</h1>
            <p className="text-sm text-slate-600 mt-2">
              Serialized Inventory & Order Verification System
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@puffkin.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-600 font-semibold mb-3">
              Demo Accounts
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-100 transition border border-slate-200 font-mono text-slate-700"
              >
                <div className="font-semibold text-slate-900">Admin</div>
                <div className="text-xs">admin@puffkin.com</div>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('production')}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-100 transition border border-slate-200 font-mono text-slate-700"
              >
                <div className="font-semibold text-slate-900">Operator</div>
                <div className="text-xs">operator@puffkin.com</div>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('warehouse')}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-100 transition border border-slate-200 font-mono text-slate-700"
              >
                <div className="font-semibold text-slate-900">Warehouse</div>
                <div className="text-xs">warehouse@puffkin.com</div>
              </button>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-slate-600 mt-4">
          For demo purposes only. Use demo accounts above.
        </p>
      </div>
    </div>
  );
}
