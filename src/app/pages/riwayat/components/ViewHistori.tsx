'use client';

import { X, Printer, ArrowLeft } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface Transaction {
  id: string;
  date: string;
  time: string;
  platNumber: string;
  driver: string;
  mode: 'Otomatis' | 'Manual';
  bruto: number;
  tara: number;
  netto: number;
  discount: number;
  totalPrice: number;
  operator: string;
  pricePerKg?: number;
}

interface ViewHistoriProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction;
  onReprint?: () => void;
}

export default function ViewHistori({
  open,
  onOpenChange,
  transaction,
  onReprint,
}: ViewHistoriProps) {
  if (!transaction) return null;

  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-gray-800">
              Detail Transaksi Timbang
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Transaction Info */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-600">ID Transaksi</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">#{transaction.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Mode Timbang</label>
                  <div className="mt-1">
                    <Badge
                      variant="outline"
                      className={
                        transaction.mode === 'Otomatis'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }
                    >
                      {transaction.mode}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Tanggal & Waktu</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    {transaction.date} - {transaction.time}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Operator</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{transaction.operator}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle & Driver Info */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Kendaraan</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-600">Nomor Plat</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{transaction.platNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Nama Supir</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{transaction.driver}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weight Details */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Timbangan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Berat Bruto</span>
                  <span className="text-xl font-bold text-gray-900">
                    {transaction.bruto.toLocaleString('id-ID')} KG
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Berat Tara</span>
                  <span className="text-xl font-bold text-gray-900">
                    {transaction.tara.toLocaleString('id-ID')} KG
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-semibold">Berat Netto</span>
                  <span className="text-2xl font-bold text-emerald-600">
                    {transaction.netto.toLocaleString('id-ID')} KG
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price Details */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Harga</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Harga per KG</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {formatCurrency(transaction.pricePerKg || 4500)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Potongan Air</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {transaction.discount}%
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-semibold">Total Harga</span>
                  <span className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(transaction.totalPrice)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              size="lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali ke Daftar
            </Button>
            <Button
              onClick={onReprint}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              size="lg"
            >
              <Printer className="w-5 h-5 mr-2" />
              Cetak Ulang
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
