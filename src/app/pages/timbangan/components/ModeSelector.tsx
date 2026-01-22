'use client';

import { Settings, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ModeSelectorProps {
  mode: 'otomatis' | 'manual';
  onModeChange: (mode: 'otomatis' | 'manual') => void;
}

export default function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Settings className="w-5 h-5" />
          Mode Timbang
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Mode Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant={mode === 'otomatis' ? 'default' : 'outline'}
            onClick={() => onModeChange('otomatis')}
            className={`h-auto flex-col items-start gap-2 p-4 ${
              mode === 'otomatis' 
                ? 'bg-emerald-700 hover:bg-emerald-800' 
                : 'hover:border-emerald-300'
            }`}
          >
            <span className="font-medium">Otomatis</span>
            <span className={`text-xs ${mode === 'otomatis' ? 'text-emerald-200' : 'text-gray-500'}`}>
              Timbangan digital
            </span>
          </Button>

          <Button
            variant={mode === 'manual' ? 'default' : 'outline'}
            onClick={() => onModeChange('manual')}
            className={`h-auto flex-col items-start gap-2 p-4 ${
              mode === 'manual' 
                ? 'bg-emerald-700 hover:bg-emerald-800' 
                : 'hover:border-emerald-300'
            }`}
          >
            <span className="font-medium">Manual</span>
            <span className={`text-xs ${mode === 'manual' ? 'text-emerald-200' : 'text-gray-500'}`}>
              Input oleh operator
            </span>
          </Button>
        </div>

        {/* Warning Message */}
        {mode === 'manual' && (
          <div className="flex gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-800 leading-relaxed">
              Dalam mode <strong>manual</strong>, berat bruto dan tara diinput oleh operator. Netto tidak bisa diedit.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
