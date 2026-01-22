'use client';

import { RotateCcw, Printer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface CalculationSummaryProps {
  beratBruto: number;
  beratTara: number | null;
  beratNetto: number | null;
  potonganPercentage: number;
  potonganKg: number;
  beratDibayar: number;
  hargaPerKg: number;
  total: number;
  statusTransaksi: string;
  modeTimbang: string;
  onBatal?: () => void;
  onReset?: () => void;
  onCetakStruk?: () => void;
}

export default function CalculationSummary({
  beratBruto,
  beratTara,
  beratNetto,
  potonganPercentage,
  potonganKg,
  beratDibayar,
  hargaPerKg,
  total,
  statusTransaksi,
  modeTimbang,
  onBatal,
  onReset,
  onCetakStruk,
}: CalculationSummaryProps) {
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  const formatWeight = (weight: number | null) => {
    return weight !== null ? `${weight.toLocaleString('id-ID')} kg` : '- kg';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg mb-1">
              Ringkasan Perhitungan (Weigh Out)
            </CardTitle>
            <p className="text-sm text-gray-500">
              Menunggu tara - transaksi belum siap cetak
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 mb-1">Total:</p>
            <p className="text-2xl font-bold text-emerald-600">
              {formatCurrency(total)}
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* First Row - Weigh Data */}
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">Berat Bruto</p>
            <p className="text-xl font-bold text-gray-900">
              {formatWeight(beratBruto)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Berat Tara</p>
            <p className="text-xl font-bold text-gray-900">
              {formatWeight(beratTara)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Berat Netto</p>
            <p className="text-xl font-bold text-gray-900">
              {formatWeight(beratNetto)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Potongan</p>
            <p className="text-xl font-bold text-gray-900">
              {potonganPercentage}% - {potonganKg} kg
            </p>
          </div>
        </div>

        {/* Second Row - Calculation Data */}
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">Berat Dibayar</p>
            <p className="text-xl font-bold text-emerald-600">
              {formatWeight(beratDibayar)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Harga per Kg</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(hargaPerKg)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Status Transaksi</p>
            <p className="text-base font-semibold text-gray-900">
              {statusTransaksi}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Mode Timbang</p>
            <p className="text-base font-semibold text-gray-900">
              {modeTimbang}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onBatal}>
              Batal
            </Button>
            <Button variant="outline" onClick={onReset}>
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
          
          <Button 
            onClick={onCetakStruk}
            disabled={beratTara === null}
            className="bg-emerald-500 hover:bg-emerald-600"
          >
            <Printer className="w-4 h-4" />
            Cetak Struk
          </Button>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-gray-500 pt-2">
          Tombol cetak hanya aktif setelah Weigh Out (tara) tersimpan dan transaksi berstatus selesai.
        </p>
      </CardContent>
    </Card>
  );
}
