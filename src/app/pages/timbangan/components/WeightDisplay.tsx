'use client';

import { Save, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface WeightDisplayProps {
  weight: number;
  isStable: boolean;
  status?: string;
  onSaveWeighIn?: () => void;
  onReset?: () => void;
}

export default function WeightDisplay({
  weight,
  isStable,
  status = 'Menimbang bruto',
  onSaveWeighIn,
  onReset,
}: WeightDisplayProps) {
  return (
    <Card >
      <CardContent className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Weight Display */}
          <Card className="bg-linear-to-br from-emerald-50 to-emerald-100 border-emerald-200 shadow-md">
            <CardContent className="p-6 flex flex-col justify-center min-h-62.5">
              <p className="text-xs text-emerald-700 mb-4 uppercase tracking-wide font-semibold">
                BERAT REALTIME - DATA DARI TIMBANGAN DIGITAL
              </p>
              
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-7xl font-bold text-gray-900 leading-none">
                  {weight.toLocaleString('id-ID', { 
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 3 
                  })}
                </span>
                <span className="text-3xl font-semibold text-gray-600">KG</span>
              </div>

              {isStable && (
                <Badge className="w-fit bg-emerald-500 hover:bg-emerald-600 text-white">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse mr-2"></div>
                  STABIL
                </Badge>
              )}
            </CardContent>
          </Card>

          {/* Right Side - Actions */}
          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Weigh In - Truk Muatan
            </h2>

            <div className="mb-6">
              <Badge className="bg-emerald-600 hover:bg-emerald-700 mb-3 text-white">
                Status: {status}
              </Badge>
              <p className="text-sm text-gray-600 leading-relaxed">
                Simpan Weigh In setelah berat stabil. Langkah harga dan cetak akan muncul pada tahap Weigh Out.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={onSaveWeighIn}
                disabled={!isStable}
                className="w-full py-6 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-base font-semibold"
                size="lg"
              >
                <Save className="w-5 h-5 mr-2" />
                Simpan Weigh In
              </Button>

              <Button
                onClick={onReset}
                variant="outline"
                className="w-full py-6 text-base font-semibold border-2"
                size="lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
