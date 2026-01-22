"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Save, 
  Usb, 
  Gauge, 
  Clock, 
  Activity, 
  RefreshCw,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface WeightSettingData {
  comPort: string;
  baudRate: string;
  delayStabil: number;
  connectionStatus: "connected" | "disconnected";
}

interface WeightSettingProps {
  onSave?: (data: WeightSettingData) => void;
}

export function WeightSetting({ onSave }: WeightSettingProps) {
  const [comPort, setComPort] = useState<string>("COM3");
  const [baudRate, setBaudRate] = useState<string>("9600");
  const [delayStabil, setDelayStabil] = useState<string>("2000");
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "disconnected">("connected");

  const handleTestConnection = () => {
    toast.promise(new Promise((res) => setTimeout(res, 1500)), {
      loading: 'Mencoba menghubungkan...',
      success: () => {
        setConnectionStatus("connected");
        return 'Timbangan Avery Weigh-Tronix terdeteksi!';
      },
      error: 'Gagal terhubung',
    });
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        comPort,
        baudRate,
        delayStabil: parseFloat(delayStabil),
        connectionStatus,
      });
    }
    toast.success("Konfigurasi hardware berhasil diperbarui");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 bg-white p-8 rounded-lg shadow-sm">
      {/* Header & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Koneksi Timbangan</h2>
          <p className="text-slate-500 mt-1">Sinkronisasi hardware timbangan digital dengan sistem.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={handleTestConnection}
            className="h-12 px-6 gap-2 border-slate-300 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            Test Koneksi
          </Button>
          <Button 
            onClick={handleSave} 
            className="bg-emerald-600 hover:bg-emerald-700 h-12 px-8 shadow-md gap-2"
          >
            <Save className="h-5 w-5" />
            Simpan Perangkat
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Status Perangkat */}
        <Card className={cn(
          "lg:col-span-12 border-l-8 transition-all",
          connectionStatus === "connected" ? "border-l-emerald-500 bg-emerald-50/30" : "border-l-red-500 bg-red-50/30"
        )}>
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-3 rounded-full",
                connectionStatus === "connected" ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
              )}>
                {connectionStatus === "connected" ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Status Perangkat saat ini</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  {connectionStatus === "connected" ? "Avery Weigh-Tronix (Aktif)" : "Perangkat Terputus"}
                </h3>
              </div>
            </div>
            <Badge className={cn(
              "text-sm px-4 py-1",
              connectionStatus === "connected" ? "bg-emerald-500" : "bg-red-500"
            )}>
              {connectionStatus === "connected" ? "ONLINE" : "OFFLINE"}
            </Badge>
          </CardContent>
        </Card>

        {/* Konfigurasi Port */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="border-b pb-4">
              <div className="flex items-center gap-2">
                <Usb className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg">Jalur Komunikasi (Serial)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="comPort" className="text-base font-semibold text-slate-700">Pilih Port (COM)</Label>
                  <Select value={comPort} onValueChange={setComPort}>
                    <SelectTrigger id="comPort" className="h-12 text-lg border-slate-200 focus:ring-blue-500">
                      <SelectValue placeholder="Pilih Port" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <SelectItem key={num} value={`COM${num}`} className="py-3">Port USB: COM{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-slate-400 italic">Identitas lubang colokan kabel timbangan.</p>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="baudRate" className="text-base font-semibold text-slate-700">Kecepatan (Baud Rate)</Label>
                  <Select value={baudRate} onValueChange={setBaudRate}>
                    <SelectTrigger id="baudRate" className="h-12 text-lg border-slate-200 focus:ring-blue-500">
                      <SelectValue placeholder="Pilih Kecepatan" />
                    </SelectTrigger>
                    <SelectContent>
                      {["4800", "9600", "19200", "38400", "115200"].map((rate) => (
                        <SelectItem key={rate} value={rate} className="py-3">{rate} bps</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-slate-400 italic">Standar umum timbangan adalah 9600.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Konfigurasi Sensor / Kestabilan */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="shadow-sm h-full ">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg">Sensivitas Angka</CardTitle>
              </div>
              <CardDescription>Mengatur ketajaman pembacaan timbangan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 relative overflow-hidden">
                <Label htmlFor="delayStabil" className="text-amber-800 font-bold flex items-center gap-2 mb-3">
                  <Clock className="h-4 w-4" /> Jeda Stabil (Milidetik)
                </Label>
                <div className="flex items-baseline gap-2">
                  <Input
                    id="delayStabil"
                    type="number"
                    value={delayStabil}
                    onChange={(e) => setDelayStabil(e.target.value)}
                    className="border-none bg-transparent text-4xl font-black p-0 h-auto w-32 focus-visible:ring-0 text-amber-900"
                  />
                  <span className="text-xl font-bold text-amber-600/50 italic underline decoration-dotted">ms</span>
                </div>
                <p className="text-[11px] text-amber-700/70 mt-4 leading-relaxed font-medium uppercase tracking-tight">
                  Semakin besar angka, sistem akan menunggu lebih lama sampai timbangan benar-benar diam.
                </p>
              </div>

              <div className="flex items-center gap-2 px-2 text-slate-500">
                <Gauge className="h-4 w-4" />
                <span className="text-xs">Rekomendasi: 2000ms untuk timbangan RAM Sawit</span>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}