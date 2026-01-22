"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  CheckCircle2,
  Scale,
  ArrowDown,
  Settings2,
  Save,
  Info
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface KalibrasiSettingProps {
  onSave?: (data: any) => void;
}

export function KalibrasiSetting({ onSave }: KalibrasiSettingProps) {
  const [currentWeight, setCurrentWeight] = useState<string>("0");
  const [isStabil, setIsStabil] = useState<boolean>(true);
  const [standardWeight, setStandardWeight] = useState<string>("1000");
  const [adcValue, setAdcValue] = useState<string>("8,392,104");
  const [faktorKalibrasi, setFaktorKalibrasi] = useState<string>("0.421992");
  const [resolusi, setResolusi] = useState<string>("10");
  const [lastUpdate, setLastUpdate] = useState<string>("12 Okt 2023");

  const handleSetTitikNol = () => {
    toast.success("Titik nol berhasil di-set", {
      description: "Timbangan sudah dikalibrasi ke posisi 0 Kg"
    });
  };

  const handleKalibrasiBeban = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      {
        loading: "Mengkalibrasi beban standar...",
        success: "Kalibrasi beban berhasil!",
        error: "Gagal kalibrasi beban",
      }
    );
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        standardWeight: parseFloat(standardWeight),
        adcValue,
        faktorKalibrasi: parseFloat(faktorKalibrasi),
        resolusi: parseInt(resolusi),
      });
    }
    toast.success("Konfigurasi kalibrasi disimpan");
  };

  return (
    <div className="space-y-3 px-4 pb-6">
      {/* Alert Warning */}
      <Alert className="bg-orange-50 border-orange-200">
        <AlertTriangle className="h-4 w-4 text-orange-600" />
        <AlertDescription className="text-sm text-orange-800">
          <strong>Perhatian:</strong> Proses kalibrasi akan mengubah parameter akurasi. Pastikan platform bersih sebelum memulai.
        </AlertDescription>
      </Alert>

      {/* Main 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT COLUMN: Pembacaan & Langkah Kalibrasi */}
        <div className="space-y-6">
          {/* Pembacaan Realtime - Tanpa Card */}
          <div className="bg-linear-to-br from-slate-50 to-slate-100 border-2 border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-700">Pembacaan Realtime</h3>
              <Badge 
                variant={isStabil ? "default" : "secondary"}
                className={cn(
                  "text-xs px-3 py-1",
                  isStabil ? "bg-green-600" : "bg-gray-400"
                )}
              >
                {isStabil ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    STABIL
                  </>
                ) : (
                  "LOADING"
                )}
              </Badge>
            </div>
            
            <div className="text-center py-8">
              <div className="flex items-baseline justify-center gap-3">
                <span className="text-7xl font-black text-slate-900 tracking-tight">
                  {currentWeight}
                </span>
                <span className="text-3xl font-bold text-slate-400">KG</span>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Tunggu indikator STABIL sebelum kalibrasi
              </p>
            </div>
          </div>

          {/* Kalibrasi Steps - Simplified */}
          <div className="space-y-4">
            {/* Step 1: Titik Nol */}
            <div className="border-l-4 border-l-emerald-500 bg-white rounded-r-lg p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-emerald-100 rounded-lg shrink-0">
                  <Scale className="h-5 w-5 text-emerald-700" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">1. Kalibrasi Titik Nol (Zero)</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Pastikan platform kosong, tunggu indikator stabil</p>
                </div>
              </div>
              <Button 
                onClick={handleSetTitikNol}
                className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2 h-11"
              >
                <ArrowDown className="h-4 w-4" />
                Set Titik Nol
              </Button>
            </div>

            {/* Step 2: Kalibrasi Beban */}
            <div className="border-l-4 border-l-blue-500 bg-white rounded-r-lg p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                  <Settings2 className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">2. Kalibrasi Beban (Span)</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Letakkan beban standar di atas timbangan</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label htmlFor="standardWeight" className="text-xs font-semibold mb-2 block">
                    Berat Beban Standar (kg)
                  </Label>
                  <Input
                    id="standardWeight"
                    type="number"
                    value={standardWeight}
                    onChange={(e) => setStandardWeight(e.target.value)}
                    placeholder="1000"
                    className="h-10"
                  />
                </div>

                <Button 
                  onClick={handleKalibrasiBeban}
                  className="w-full bg-blue-600 hover:bg-blue-700 gap-2 h-11"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Kalibrasi Beban
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Data Teknis & Info */}
        <div className="space-y-6">
          {/* Technical Information */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h3 className="text-base font-semibold text-slate-900">Data Teknis Kalibrasi</h3>
              <Button 
                onClick={handleSave}
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 gap-2 h-9"
              >
                <Save className="h-3 w-3" />
                Simpan
              </Button>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-slate-500">
                    ADC Value
                  </Label>
                  <Input
                    value={adcValue}
                    disabled
                    className="bg-slate-50 font-mono text-sm h-9"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-slate-500">
                    Faktor Kalibrasi
                  </Label>
                  <Input
                    value={faktorKalibrasi}
                    disabled
                    className="bg-slate-50 font-mono text-sm h-9"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-slate-500">
                    Resolusi
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={resolusi}
                      disabled
                      className="bg-slate-50 font-mono text-sm h-9"
                    />
                    <span className="text-sm text-slate-500">kg</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-slate-500">
                    Terakhir Update
                  </Label>
                  <Input
                    value={lastUpdate}
                    disabled
                    className="bg-slate-50 text-sm h-9"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Info Box - Simplified */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <div className="flex gap-3">
              <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm text-blue-800">
                <p className="font-semibold">Panduan Kalibrasi:</p>
                <ol className="list-decimal list-inside space-y-1 text-xs leading-relaxed">
                  <li>Pastikan platform timbangan benar-benar kosong</li>
                  <li>Klik "Set Titik Nol" saat indikator STABIL</li>
                  <li>Letakkan beban standar (misal: 1000 kg)</li>
                  <li>Masukkan nilai beban standar di form</li>
                  <li>Klik "Kalibrasi Beban" saat STABIL</li>
                  <li>Simpan konfigurasi setelah selesai</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Technical Note */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Catatan:</strong> Data teknis di atas bersifat <em>read-only</em> dan dihasilkan 
              otomatis oleh sistem. Informasi ini membantu teknisi saat troubleshooting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
