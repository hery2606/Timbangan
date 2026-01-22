'use client';

import { Truck, Search, Lock, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface VehicleFormProps {
  plateNumber: string;
  driverName: string;
  commodity: string;
  vehicleType: string;
  onPlateNumberChange: (value: string) => void;
  onDriverNameChange: (value: string) => void;
  onCommodityChange: (value: string) => void;
  onVehicleTypeChange: (value: string) => void;
}

const drivers = ['Ahmad Yani', 'Budi Santoso', 'Siti Aminah', 'Andi Wijaya', 'Dewi Lestari'];
const commodities = ['Tandan Buah Segar (TBS)', 'Kelapa Sawit Olahan', 'Buah Sawit Mentah'];

export default function VehicleForm({
  plateNumber,
  driverName,
  commodity,
  vehicleType,
  onPlateNumberChange,
  onDriverNameChange,
  onCommodityChange,
  onVehicleTypeChange,
}: VehicleFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Truck className="w-5 h-5" />
          Data Kendaraan & Supir
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Nomor Plat */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Nomor Plat
          </label>
          <div className="relative">
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => onPlateNumberChange(e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="BM 8291 QA"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Nama Supir */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Nama Supir
          </label>
          <div className="relative">
            <select
              value={driverName}
              onChange={(e) => onDriverNameChange(e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all appearance-none bg-white"
            >
              {drivers.map((driver) => (
                <option key={driver} value={driver}>
                  {driver}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Komoditas */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Komoditas
          </label>
          <div className="relative">
            <select
              value={commodity}
              onChange={(e) => onCommodityChange(e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all appearance-none bg-gray-50"
              disabled
            >
              {commodities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Default komoditas untuk transaksi harian.
          </p>
        </div>

        {/* Jenis Kendaraan (optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Jenis Kendaraan (optional)
          </label>
          <input
            type="text"
            value={vehicleType}
            onChange={(e) => onVehicleTypeChange(e.target.value)}
            placeholder="Contoh: Colt Diesel"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
          />
          <p className="text-xs text-gray-500 mt-2">
            Data di atas hanya diisi saat awal transaksi (Weigh In). Setelah tersimpan, data menjadi hanya baca hingga transaksi selesai.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
