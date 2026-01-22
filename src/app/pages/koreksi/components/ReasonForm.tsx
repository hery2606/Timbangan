"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ReasonFormProps {
  onReasonChange?: (reason: string) => void;
  correctedBy?: string;
  correctionTime?: string;
}

export function ReasonForm({ 
  onReasonChange,
  correctedBy = 'Budi Santoso',
  correctionTime = '25 Okt 2023 · 14:42'
}: ReasonFormProps) {
  const [reason, setReason] = useState<string>('');

  const handleReasonChange = (value: string) => {
    setReason(value);
    if (onReasonChange) {
      onReasonChange(value);
    }
  };

  return (
    <Card className="w-full max-w-7xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle>Alasan Koreksi</CardTitle>
          <p className="text-sm text-gray-500">
            Wajib diisi untuk setiap perubahan.
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reason">
            Reason for correction <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="reason"
            placeholder="Kesalahan input berat tara manual pada transaksi sebelumnya."
            value={reason}
            onChange={(e) => handleReasonChange(e.target.value)}
            className="min-h-25 resize-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              DIKOREKSI OLEH
            </p>
            <p className="font-medium text-gray-900">{correctedBy}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              WAKTU KOREKSI
            </p>
            <p className="font-medium text-gray-900">{correctionTime}</p>
          </div>
        </div>

        <div className="flex items-start justify-between pt-2">
          <p className="text-sm text-gray-500">
            Correction will be logged dan dapat ditelusuri kapan saja.
          </p>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              ESTIMASI NILAI BARU
            </p>
            <p className="text-sm font-medium text-gray-900">
              Netto & pembayaran akan diperbarui otomatis.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
