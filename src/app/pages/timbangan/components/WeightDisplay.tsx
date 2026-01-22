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
    <Card className="shrink-0">
      <CardContent className="p-3">
        <div className="flex gap-4">
          {/* Left Side - Weight Display */}
          <Card className="flex-1 bg-linear-to-br from-emerald-50 to-emerald-100 border-emerald-200 shadow-md">
            <CardContent className="p-4 flex flex-col justify-center items-center h-full min-h-[140px]">
              <p className="text-[10px] text-emerald-700 mb-1 uppercase tracking-wide font-semibold text-center">
                BERAT REALTIME
              </p>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-bold text-gray-900 leading-none tracking-tight">
                  {weight.toLocaleString('id-ID', { 
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 3 
                  })}
                </span>
                <span className="text-xl font-semibold text-gray-600">KG</span>
              </div>

              {isStable && (
                <Badge className="h-6 px-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse mr-1.5"></div>
                  STABIL
                </Badge>
              )}
            </CardContent>
          </Card>

          {/* Right Side - Actions */}
          <div className="flex-[0.8] flex flex-col justify-center gap-3">
            <div>
              <Badge className="bg-emerald-600 hover:bg-emerald-700 mb-1.5 text-white text-xs">
                Status: {status}
              </Badge>
              <p className="text-xs text-gray-600 leading-tight">
                Simpan setelah stabil.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={onSaveWeighIn}
                disabled={!isStable}
                className="h-10 text-sm font-semibold bg-emerald-500 hover:bg-emerald-600"
              >
                <Save className="w-4 h-4 mr-1.5" />
                Simpan
              </Button>

              <Button
                onClick={onReset}
                variant="outline"
                className="h-10 text-sm font-semibold border-2"
              >
                <RotateCcw className="w-4 h-4 mr-1.5" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
