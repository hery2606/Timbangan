'use client';

import { Zap, Hand } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface TotalTransactionProps {
  otomatisCount?: number;
  manualCount?: number;
}

export default function TotalTransaction({
  otomatisCount = 38,
  manualCount = 4,
}: TotalTransactionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          Jumlah Transaksi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mode Otomatis */}
          <Card className="bg-emerald-50 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-medium text-emerald-700">
                  Mode Otomatis
                </span>
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Zap className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <div className="text-4xl font-bold text-emerald-900">
                {otomatisCount}
              </div>
            </CardContent>
          </Card>

          {/* Mode Manual */}
          <Card className="bg-emerald-50 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-medium text-emerald-700">
                  Mode Manual
                </span>
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Hand className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <div className="text-4xl font-bold text-emerald-900">
                {manualCount}
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
