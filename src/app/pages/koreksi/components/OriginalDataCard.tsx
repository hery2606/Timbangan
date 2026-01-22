import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface OriginalDataCardProps {
  transactionNumber: string;
  date: string;
  time: string;
  plateNumber: string;
  driverName: string;
  operator: string;
  commodity: string;
  bruto: number;
  tara: number;
  netto: number;
  potongan: number;
  beratDibayar: number;
  totalPembayaran: number;
}

export function OriginalDataCard({
  transactionNumber = 'TRX-8821',
  date = '25 Okt 2023',
  time = '13:45',
  plateNumber = 'BM 8291 QA',
  driverName = 'Ahmad Yani',
  operator = 'Siti Aminah',
  commodity = 'Kelapa Sawit (TBS)',
  bruto = 8500,
  tara = 6050,
  netto = 2450,
  potongan = 3.0,
  beratDibayar = 2376.5,
  totalPembayaran = 5703600,
}: Partial<OriginalDataCardProps>) {
  return (
    <Card className="w-full max-w-7xl mx-auto">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Koreksi Transaksi #{transactionNumber}</CardTitle>
            <CardDescription className="mt-1">
              Semua perubahan akan direkam untuk keperluan audit.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            Original data cannot be edited.
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Header Section */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-4">Data Transaksi Asli</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Column 1 */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Nomor Tiket</p>
                  <p className="font-medium text-gray-900">{transactionNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Nomor Plat</p>
                  <p className="font-medium text-gray-900">{plateNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Berat Bruto</p>
                  <p className="font-medium text-gray-900">{bruto.toLocaleString('id-ID')} Kg</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Potongan</p>
                  <p className="font-medium text-gray-900">{potongan}%</p>
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Tanggal & Waktu</p>
                  <p className="font-medium text-gray-900">{date} · {time}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Nama Supir</p>
                  <p className="font-medium text-gray-900">{driverName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Berat Tara</p>
                  <p className="font-medium text-gray-900">{tara.toLocaleString('id-ID')} Kg</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Berat Dibayar</p>
                  <p className="font-medium text-gray-900">{beratDibayar.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Kg</p>
                </div>
              </div>

              {/* Column 3 */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Operator</p>
                  <p className="font-medium text-gray-900">{operator}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Komoditas</p>
                  <p className="font-medium text-gray-900">{commodity}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Berat Netto</p>
                  <p className="font-medium text-gray-900">{netto.toLocaleString('id-ID')} Kg</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Total Pembayaran</p>
                  <p className="font-medium text-gray-900">Rp {totalPembayaran.toLocaleString('id-ID')}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Footer Note */}
          <p className="text-sm text-gray-500 italic">
            Data di atas bersifat arsip dan tidak dapat diubah.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
