"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CorrectionFormProps {
  onSubmit?: (data: CorrectionData) => void;
}

interface CorrectionData {
  tara: number;
  potongan: number;
  hargaPerKg: number;
  beratNetto: number;
  totalPembayaran: number;
}

export function CorrectionForm({ onSubmit }: CorrectionFormProps) {
  const [tara, setTara] = useState<string>('6.050');
  const [bruto, setBruto] = useState<string>('6.000');
  const [potongan, setPotongan] = useState<string>('3.0');
  const [hargaPerKg, setHargaPerKg] = useState<string>('2.400');

  const calculateValues = () => {
    const taraNum = parseFloat(tara) || 0;
    const brutoNum = parseFloat(bruto) || 0;
    const potonganNum = parseFloat(potongan) || 0;
    const hargaNum = parseFloat(hargaPerKg) || 0;

    const beratNetto = brutoNum - taraNum;
    const beratDibayar = beratNetto - (beratNetto * potonganNum / 100);
    const totalPembayaran = beratDibayar * hargaNum;

    return { beratNetto, beratDibayar, totalPembayaran };
  };

  const { beratNetto, beratDibayar, totalPembayaran } = calculateValues();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({
        tara: parseFloat(tara),
        potongan: parseFloat(potongan),
        hargaPerKg: parseFloat(hargaPerKg),
        beratNetto,
        totalPembayaran,
      });
    }
  };

  return (
    <Card className="w-full max-w-7xl mx-auto">
      <CardHeader>
        <CardTitle>Nilai yang Dikoreksi</CardTitle>
        <CardDescription>
          Hanya beberapa field yang bisa diubah. Perhitungan lain akan mengikuti otomatis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tara */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tara" className="flex items-center gap-2">
                Tara (Kg)
                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">
                  Dapat dikoreksi
                </span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="tara"
                  type="number"
                  step="0.001"
                  value={tara}
                  onChange={(e) => setTara(e.target.value)}
                  className="bg-gray-50"
                />
                <span className="text-sm text-gray-500 min-w-7.5">Kg</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bruto">Nilai Baru</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="bruto"
                  type="number"
                  step="0.001"
                  value={bruto}
                  onChange={(e) => setBruto(e.target.value)}
                  placeholder="Isi nilai baru..."
                  className="bg-white"
                />
                <span className="text-sm text-gray-500 min-w-7.5">Kg</span>
              </div>
            </div>
          </div>

          {/* Potongan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="potongan" className="flex items-center gap-2">
                Potongan (%)
                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">
                  Dapat dikoreksi
                </span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="potongan"
                  type="number"
                  step="0.1"
                  value={potongan}
                  onChange={(e) => setPotongan(e.target.value)}
                  className="bg-gray-50"
                />
                <span className="text-sm text-gray-500 min-w-7.5">%</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Nilai Baru</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  step="0.1"
                  placeholder="Isi nilai baru..."
                  className="bg-white"
                />
                <span className="text-sm text-gray-500 min-w-7.5">%</span>
              </div>
            </div>
          </div>

          {/* Harga per Kg */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hargaPerKg" className="flex items-center gap-2">
                Harga per Kg (Rp)
                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">
                  Dapat dikoreksi
                </span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="hargaPerKg"
                  type="number"
                  step="1"
                  value={hargaPerKg}
                  onChange={(e) => setHargaPerKg(e.target.value)}
                  className="bg-gray-50"
                />
                <span className="text-sm text-gray-500 min-w-12.5">Rp/Kg</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Nilai Baru</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  step="1"
                  placeholder="Isi nilai baru..."
                  className="bg-white"
                />
                <span className="text-sm text-gray-500 min-w-12.5">Rp/Kg</span>
              </div>
            </div>
          </div>

          {/* Summary Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-gray-600 mb-3">
              Berat netto, berat dibayar, dan total pembayaran akan dihitung ulang secara otomatis dan tidak dapat diinput manual.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase">Berat Netto</p>
                <p className="text-lg font-semibold text-gray-900">
                  {beratNetto.toFixed(3)} <span className="text-sm font-normal text-gray-600">Kg</span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase">Berat Dibayar</p>
                <p className="text-lg font-semibold text-gray-900">
                  {beratDibayar.toFixed(3)} <span className="text-sm font-normal text-gray-600">Kg</span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 uppercase">Total Pembayaran</p>
                <p className="text-lg font-semibold text-gray-900">
                  Rp {totalPembayaran.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
