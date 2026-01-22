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
    <Card className="h-full flex flex-col">
      <CardHeader className="py-3 px-4">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Truck className="w-4 h-4" />
          Data Kendaraan & Supir
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 px-4 pb-4 flex-1 overflow-y-auto">
        {/* Nomor Plat */}
        <div>
          <label className="block text-xs font-medium text-gray-900 mb-1">Nomor Plat</label>
          <div className="relative">
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => onPlateNumberChange(e.target.value)}
              className="w-full px-3 py-1.5 pr-8 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none"
              placeholder="BM 8291 QA"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Nama Supir */}
        <div>
          <label className="block text-xs font-medium text-gray-900 mb-1">Nama Supir</label>
          <div className="relative">
            <select
              value={driverName}
              onChange={(e) => onDriverNameChange(e.target.value)}
              className="w-full px-3 py-1.5 pr-8 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none appearance-none bg-white"
            >
              {drivers.map((driver) => (
                <option key={driver} value={driver}>{driver}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Komoditas */}
        <div>
          <label className="block text-xs font-medium text-gray-900 mb-1">Komoditas</label>
          <div className="relative">
            <select
              value={commodity}
              onChange={(e) => onCommodityChange(e.target.value)}
              className="w-full px-3 py-1.5 pr-8 border border-gray-300 rounded-md text-sm bg-gray-50 outline-none appearance-none"
              disabled
            >
              {commodities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <Lock className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Jenis Kendaraan (optional) */}
        <div>
          <label className="block text-xs font-medium text-gray-900 mb-1">Jenis Kendaraan</label>
          <input
            type="text"
            value={vehicleType}
            onChange={(e) => onVehicleTypeChange(e.target.value)}
            placeholder="Contoh: Colt Diesel"
            className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-emerald-500 outline-none"
          />
        </div>
      </CardContent>
    </Card>
  );
}
