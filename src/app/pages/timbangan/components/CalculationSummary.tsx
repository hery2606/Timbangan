'use client';

import { useState } from 'react';
import { RotateCcw, Printer, AlertTriangle, CheckCircle2, Loader2, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { toast } from 'sonner';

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
  
  // -- PRINTER STATE --
  const [selectedPrinter, setSelectedPrinter] = useState<string>('printer-kasir');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [printStatus, setPrintStatus] = useState<'idle' | 'printing' | 'error' | 'success'>('idle');
  const [printError, setPrintError] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  const formatWeight = (weight: number | null) => {
    return weight !== null ? `${weight.toLocaleString('id-ID')} kg` : '- kg';
  };

  // Triggered when "Cetak Struk" is clicked
  const handlePrintClick = () => {
    if (beratTara === null) {
      toast.error('Data belum lengkap. Silakan lakukan penimbangan tara terlebih dahulu.');
      return;
    }
    setPrintStatus('idle');
    setPrintError(null);
    setIsConfirmOpen(true);
  };

  // Execute printing logic
  const handleConfirmPrint = async () => {
    setPrintStatus('printing');
    
    // Simulate printing process with potential random errors
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Delay simulation

      // 30% chance of random error for demonstration
      const randomError = Math.random() < 0.3;
      
      if (randomError) {
         // Randomly select an error type
         const errorType = Math.random();
         if (errorType < 0.33) throw new Error("Printer Gagal: Kertas Habis (Out of Paper)");
         else if (errorType < 0.66) throw new Error("Printer Gagal: Tidak dapat terhubung ke perangkat (Disconnected)");
         else throw new Error("Printer Gagal: Error tidak diketahui (Generic Error)");
      }

      setPrintStatus('success');
      toast.success("Struk berhasil dicetak!");
      
      // Delay closing modal slightly to show success state
      setTimeout(() => {
        setIsConfirmOpen(false);
        if (onCetakStruk) onCetakStruk();
      }, 1500);

    } catch (err: any) {
      setPrintStatus('error');
      setPrintError(err.message || "Gagal mencetak struk.");
      toast.error("Gagal mencetak struk");
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="py-3 px-4 shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-sm font-semibold mb-0.5">Ringkasan (Weigh Out)</CardTitle>
            <p className="text-xs text-gray-500">Menunggu TARA</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-600">Total:</p>
            <p className="text-lg font-bold text-emerald-600 leading-none">{formatCurrency(total)}</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3 px-4 pb-4 flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto min-h-0 space-y-3">
            {/* Row 1: Weights */}
            <div className="grid grid-cols-4 gap-2 bg-slate-50 p-2 rounded-md border border-slate-100">
                <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Bruto</p>
                    <p className="text-sm font-bold text-gray-900">{formatWeight(beratBruto)}</p>
                </div>
                <div>
                     <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Tara</p>
                    <p className="text-sm font-bold text-gray-900">{formatWeight(beratTara)}</p>
                </div>
                 <div>
                     <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Netto</p>
                    <p className="text-sm font-bold text-gray-900">{formatWeight(beratNetto)}</p>
                </div>
                 <div>
                     <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Potongan</p>
                    <p className="text-sm font-bold text-gray-900">{potonganPercentage}% ({potonganKg} kg)</p>
                </div>
            </div>

             {/* Row 2: Financials */}
            <div className="grid grid-cols-4 gap-2">
                 <div>
                    <p className="text-[10px] text-gray-500 mb-1">Berat Bayar</p>
                    <p className="text-sm font-bold text-emerald-600">{formatWeight(beratDibayar)}</p>
                </div>
                 <div>
                    <p className="text-[10px] text-gray-500 mb-1">Harga/Kg</p>
                    <p className="text-sm font-bold text-gray-900">{formatCurrency(hargaPerKg)}</p>
                </div>
                 <div>
                    <p className="text-[10px] text-gray-500 mb-1">Status</p>
                    <p className="text-xs font-semibold text-gray-800 bg-slate-100 px-2 py-0.5 rounded-full w-fit">{statusTransaksi}</p>
                </div>
                 <div>
                    <p className="text-[10px] text-gray-500 mb-1">Mode</p>
                    <p className="text-xs font-semibold text-gray-800">{modeTimbang}</p>
                </div>
            </div>
        </div>

        {/* Action Buttons & Printer Selection */}
        <div className="flex flex-col gap-3 pt-3 border-t border-gray-200 shrink-0">
           
           {/* Printer Selector */}
           <div className="flex items-center justify-between bg-slate-50 p-2 rounded-md border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                 <Printer className="w-3.5 h-3.5 text-emerald-600" />
                 <span>Printer:</span>
              </div>
              <div className="w-[180px]">
                <Select value={selectedPrinter} onValueChange={setSelectedPrinter}>
                  <SelectTrigger className="h-7 text-xs bg-white">
                    <SelectValue placeholder="Pilih Printer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="printer-kasir" className="text-xs">Struk Kasir (80mm)</SelectItem>
                    <SelectItem value="printer-kantor" className="text-xs">Kantor (A4)</SelectItem>
                    <SelectItem value="pdf" className="text-xs">PDF</SelectItem>
                  </SelectContent>
                </Select>
              </div>
           </div>

           <div className="flex justify-between items-center gap-2">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onBatal} className="h-8 text-xs">
                Batal
              </Button>
              <Button variant="outline" size="sm" onClick={onReset} className="h-8 text-xs">
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                Reset
              </Button>
            </div>
            
            <Button 
              onClick={handlePrintClick}
              disabled={beratTara === null}
              size="sm"
              className="bg-emerald-500 hover:bg-emerald-600 min-w-[120px] h-8 text-xs"
            >
              <Printer className="w-3.5 h-3.5 mr-1.5" />
              Cetak Struk
            </Button>
          </div>
        </div>
      </CardContent>

      {/* CONFIRMATION DIALOG */}
      <Dialog open={isConfirmOpen} onOpenChange={(open) => {
         if (printStatus !== 'printing') setIsConfirmOpen(open);
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Konfirmasi Cetak Struk</DialogTitle>
            <DialogDescription>
              Pastikan kertas tersedia dan printer terhubung.
            </DialogDescription>
          </DialogHeader>
          
          <div className="bg-slate-50 p-4 rounded-md space-y-3 text-sm">
             <div className="flex justify-between">
                <span className="text-slate-500">Total Transaksi:</span>
                <span className="font-bold text-slate-900">{formatCurrency(total)}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-slate-500">Berat Bersih:</span>
                <span className="font-medium text-slate-900">{formatWeight(beratNetto)}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-slate-500">Printer:</span>
                <span className="font-medium text-emerald-600">
                    {selectedPrinter === 'printer-kasir' ? 'Printer Struk Kasir' : 
                     selectedPrinter === 'printer-kantor' ? 'Printer Kantor' : 'PDF'}
                </span>
             </div>
          </div>

          {/* Error Alert */}
          {printStatus === 'error' && (
             <Alert variant="destructive" className="mt-2">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Gagal Mencetak</AlertTitle>
                <AlertDescription>{printError}</AlertDescription>
             </Alert>
          )}

           {/* Success Alert */}
          {printStatus === 'success' && (
             <Alert className="mt-2 border-emerald-200 bg-emerald-50 text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <AlertTitle>Berhasil</AlertTitle>
                <AlertDescription>Data telah dikirim ke printer.</AlertDescription>
             </Alert>
          )}

          <DialogFooter className="mt-4 gap-2 sm:gap-0">
             <Button 
               variant="outline" 
               onClick={() => setIsConfirmOpen(false)}
               disabled={printStatus === 'printing'}
              >
               {printStatus === 'error' ? 'Tutup' : 'Batal'}
             </Button>
             
             {printStatus !== 'success' && (
               <Button 
                onClick={handleConfirmPrint}
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={printStatus === 'printing'}
               >
                 {printStatus === 'printing' ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Mencetak...
                    </>
                 ) : printStatus === 'error' ? (
                     "Coba Lagi"
                 ) : (
                    <>
                     <Printer className="w-4 h-4 mr-2" />
                     Cetak Sekarang
                    </>
                 )}
               </Button>
             )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
