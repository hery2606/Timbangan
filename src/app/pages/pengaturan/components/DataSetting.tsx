"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Database, Download, Upload, Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface DataSettingProps {
  onBackup?: () => void;
  onRestore?: () => void;
}

export function DataSetting({ onBackup, onRestore }: DataSettingProps) {
  const [backupLocation, setBackupLocation] = useState<string>('D: / Timbangan / Backup');
  const [lastBackup, setLastBackup] = useState<string>('25 Okt 2023 · 08:12 WIB');

  const handleBackup = () => {
    if (onBackup) {
      onBackup();
    }
    toast.success('Backup data berhasil!', {
      description: 'Data transaksi telah disimpan dengan aman.'
    });
    setLastBackup(new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    }));
  };

  const handleRestore = () => {
    if (confirm('Apakah Anda yakin ingin restore data? Data saat ini akan ditimpa.')) {
      if (onRestore) {
        onRestore();
      }
      toast.success('Restore data berhasil!', {
        description: 'Data telah dipulihkan dari backup.'
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Manajemen Data */}
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Manajemen Data</CardTitle>
              <CardDescription>
                Backup dan pemulihan data dengan istilah yang mudah.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Backup Data Timbang */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900">Backup data timbang</h4>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBackup}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Backup data
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRestore}
                  className="gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Restore data
                </Button>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              Simpan cadangan agar riwayat transaksi aman jika komputer bermasalah.
            </p>

            {/* Lokasi Penyimpanan */}
            <div className="space-y-2">
              <Label htmlFor="backupLocation">Lokasi penyimpanan</Label>
              <Input
                id="backupLocation"
                value={backupLocation}
                onChange={(e) => setBackupLocation(e.target.value)}
                className="max-w-md"
              />
            </div>

            <p className="text-xs text-gray-500">
              Folder sederhana yang mudah ditemukan oleh operator.
            </p>

            {/* Backup Terakhir */}
            <div className="space-y-2">
              <Label>Backup terakhir</Label>
              <div className="flex items-center gap-2">
                <Input
                  value={lastBackup}
                  disabled
                  className="max-w-md bg-gray-50"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Informasi Sistem */}
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Informasi Sistem</CardTitle>
              <CardDescription>
                Hanya untuk informasi, tidak perlu disentuh setiap hari.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Versi Aplikasi */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Versi aplikasi
              </p>
              <p className="font-semibold text-gray-900">v1.4.2</p>
            </div>

            {/* Status Database */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Status database
              </p>
              <div className="flex items-center gap-2">
                <Badge variant="default" className="bg-green-600">
                  Normal
                </Badge>
              </div>
            </div>

            {/* Sinkron Offline */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Sinkron offline
              </p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  Tidak aktif
                </Badge>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          <p className="text-sm text-gray-500">
            Informasi ini membantu teknisi saat diperlukan, namun tidak mengganggu operator harian.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
