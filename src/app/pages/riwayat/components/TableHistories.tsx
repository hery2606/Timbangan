'use client';

import { Eye, Printer } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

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
}

interface TableHistoriesProps {
  transactions?: Transaction[];
  onViewDetail?: (id: string) => void;
  onReprint?: (id: string) => void;
}

export default function TableHistories({ 
  transactions, 
  onViewDetail,
  onReprint 
}: TableHistoriesProps) {
  const defaultTransactions: Transaction[] = [
    {
      id: '1',
      date: '25/10/2023',
      time: '14:32',
      platNumber: 'BM 8291 QA',
      driver: 'Ahmad Yani',
      mode: 'Otomatis',
      bruto: 12500,
      tara: 1250,
      netto: 11250,
      discount: 2.0,
      totalPrice: 295312500,
      operator: 'Budi S.',
    },
    {
      id: '2',
      date: '25/10/2023',
      time: '13:45',
      platNumber: 'BK 9921 ZZ',
      driver: 'Suherman',
      mode: 'Manual',
      bruto: 24800,
      tara: 2300,
      netto: 22500,
      discount: 3.0,
      totalPrice: 551250000,
      operator: 'Budi S.',
    },
    {
      id: '3',
      date: '25/10/2023',
      time: '11:20',
      platNumber: 'BM 4512 AB',
      driver: 'Joko Susilo',
      mode: 'Otomatis',
      bruto: 11800,
      tara: 700,
      netto: 11100,
      discount: 2.0,
      totalPrice: 272475000,
      operator: 'Siti M.',
    },
    {
      id: '4',
      date: '25/10/2023',
      time: '10:15',
      platNumber: 'BM 7712 RR',
      driver: 'Bambang',
      mode: 'Otomatis',
      bruto: 32000,
      tara: 1850,
      netto: 30150,
      discount: 2.5,
      totalPrice: 740175000,
      operator: 'Siti M.',
    },
  ];

  const data = transactions || defaultTransactions;

  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Riwayat transaksi timbang
          </h2>
          <p className="text-sm text-gray-600">
            Klik ikon mata untuk melihat detail lengkap dan ikon printer untuk cetak ulang.
          </p>
        </div>

        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold whitespace-nowrap">TANGGAL & JAM</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">NOMOR PLAT</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">SUPIR</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">MODE</TableHead>
                <TableHead className="font-semibold text-right whitespace-nowrap">BRUTO (KG)</TableHead>
                <TableHead className="font-semibold text-right whitespace-nowrap">TARA (KG)</TableHead>
                <TableHead className="font-semibold text-right whitespace-nowrap">NETTO (KG)</TableHead>
                <TableHead className="font-semibold text-right whitespace-nowrap">POTONGAN (%)</TableHead>
                <TableHead className="font-semibold text-right whitespace-nowrap">TOTAL HARGA</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">OPERATOR</TableHead>
                <TableHead className="font-semibold text-center whitespace-nowrap">AKSI</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((transaction) => (
                <TableRow key={transaction.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium whitespace-nowrap">
                    <div>{transaction.date}</div>
                    <div className="text-xs text-gray-500">{transaction.time}</div>
                  </TableCell>
                  <TableCell className="font-medium whitespace-nowrap">{transaction.platNumber}</TableCell>
                  <TableCell className="whitespace-nowrap">{transaction.driver}</TableCell>
                  <TableCell className="whitespace-nowrap">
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
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {transaction.bruto.toLocaleString('id-ID')}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {transaction.tara.toLocaleString('id-ID')}
                  </TableCell>
                  <TableCell className="text-right font-semibold whitespace-nowrap">
                    {transaction.netto.toLocaleString('id-ID')}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">{transaction.discount}</TableCell>
                  <TableCell className="text-right font-semibold whitespace-nowrap">
                    {formatCurrency(transaction.totalPrice)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{transaction.operator}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetail?.(transaction.id)}
                        className="h-8 w-8 p-0 hover:bg-gray-200"
                        title="Lihat Detail"
                      >
                        <Eye className="h-4 w-4 text-gray-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onReprint?.(transaction.id)}
                        className="h-8 w-8 p-0 hover:bg-gray-200"
                        title="Cetak Ulang"
                      >
                        <Printer className="h-4 w-4 text-gray-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination Info */}
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>Menampilkan 1-{data.length} dari 128 transaksi</span>
        </div>
      </CardContent>
    </Card>
  );
}
