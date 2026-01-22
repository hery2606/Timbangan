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
import { 
  Save, 
  Building2, 
  Scale, 
  Settings2, 
  Wallet, 
  Printer,
  Info
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface SettingData {
  companyName: string;
  defaultScale: string;
  defaultCommodity: string;
  defaultDiscount: number;
  defaultPrice: number;
  printFormat: string;
}

interface GeneralSettingProps {
  onSave?: (data: SettingData) => void;
}

export function GeneralSetting({ onSave }: GeneralSettingProps) {
  const [companyName, setCompanyName] = useState("CV. Sawit Makmur Jaya");
  const [defaultScale, setDefaultScale] = useState("otomatis");
  const [defaultCommodity, setDefaultCommodity] = useState("TBS - Tandan Buah Segar");
  const [defaultDiscount, setDefaultDiscount] = useState("3.0");
  const [defaultPrice, setDefaultPrice] = useState("2450");
  const [printFormat, setPrintFormat] = useState("thermal-58mm");

  const handleSave = () => {
    if (onSave) {
      onSave({
        companyName,
        defaultScale,
        defaultCommodity,
        defaultDiscount: parseFloat(defaultDiscount),
        defaultPrice: parseFloat(defaultPrice),
        printFormat,
      });
    }
    toast.success("Pengaturan disimpan");
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-sm">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Konfigurasi Sistem</h2>
          <p className="text-slate-500 mt-1">Atur parameter dasar operasional timbangan di sini.</p>
        </div>
        <Button 
          onClick={handleSave} 
          size="lg" 
          className="bg-green-500 hover:bg-green-700 h-12 px-8 shadow-md transition-all active:scale-95 gap-2"
        >
          <Save className="h-5 w-5" />
          Simpan Semua Pengaturan
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Kolom Kiri: Identitas & Preferensi Cetak */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-slate-600" />
                <CardTitle className="text-lg">Profil Usaha</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-slate-700 font-medium">Nama RAM / Pengepul</Label>
                <Input
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="h-11 text-base focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-medium">Mode Timbang Default</Label>
                  <div className="flex p-1 bg-slate-100 rounded-lg border">
                    <button
                      type="button"
                      onClick={() => setDefaultScale("otomatis")}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                        defaultScale === "otomatis" ? "bg-white shadow-sm text-emerald-700" : "text-slate-500 hover:text-slate-700"
                      )}
                    >
                      <Scale className="h-4 w-4" /> Otomatis
                    </button>
                    <button
                      type="button"
                      onClick={() => setDefaultScale("manual")}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                        defaultScale === "manual" ? "bg-white shadow-sm text-emerald-700" : "text-slate-500 hover:text-slate-700"
                      )}
                    >
                      Manual
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-700 font-medium italic flex items-center gap-2">
                    <Printer className="h-4 w-4" /> Ukuran Tiket
                  </Label>
                  <Select value={printFormat} onValueChange={setPrintFormat}>
                    <SelectTrigger className="h-11 border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="thermal-58mm">Thermal 58mm</SelectItem>
                      <SelectItem value="thermal-80mm">Thermal 80mm</SelectItem>
                      <SelectItem value="a4">Kertas A4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              Pengaturan ini akan diterapkan pada setiap transaksi baru. Perubahan harga tidak akan mempengaruhi transaksi yang sudah selesai.
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Parameter Harga & Komoditas */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="shadow-md border-gray-400 overflow-hidden">
            <CardHeader className="bg-emerald-50 border-b border-emerald-100">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-emerald-700" />
                <CardTitle className="text-lg text-emerald-900">Standar Transaksi</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Komoditas Utama</Label>
                <Select value={defaultCommodity} onValueChange={setDefaultCommodity}>
                  <SelectTrigger className="h-12 text-lg font-semibold border-emerald-200 focus:ring-emerald-500 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TBS - Tandan Buah Segar">TBS - Tandan Buah Segar</SelectItem>
                    <SelectItem value="Kelapa Sawit">Kelapa Sawit</SelectItem>
                    <SelectItem value="Karet">Karet</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-gray-400 relative overflow-hidden">
                  <Label className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 block">
                    Potongan (POT) Default
                  </Label>
                  <div className="flex items-baseline gap-2">
                    <Input
                      type="number"
                      value={defaultDiscount}
                      onChange={(e) => setDefaultDiscount(e.target.value)}
                      className="border-none bg-transparent text-3xl font-black p-0 h-auto w-24 focus-visible:ring-0"
                    />
                    <span className="text-xl font-bold text-slate-400">%</span>
                  </div>
                  
                </div>

                <Card className="border-gray-400  shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-emerald-900 flex items-center gap-2">
                      <Wallet className="h-4 w-4" />
                      Harga Beli Standar
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Harga default form timbang
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2 p-4 bg-white rounded-lg border border-emerald-100">
                      <span className="text-lg font-medium text-slate-500">Rp</span>
                      <Input
                        type="number"
                        value={defaultPrice}
                        onChange={(e) => setDefaultPrice(e.target.value)}
                        className="border-none bg-transparent text-3xl font-bold p-0 h-auto flex-1 focus-visible:ring-0 text-emerald-700"
                      />
                      <span className="text-sm font-medium text-slate-400">/Kg</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}