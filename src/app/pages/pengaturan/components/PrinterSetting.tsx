"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Printer, Bluetooth, Usb, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { toast } from 'sonner';
import { Separator } from '@/components/ui/separator';

export function PrinterSetting() {
  const [connectionType, setConnectionType] = useState<'usb' | 'bluetooth' | 'network'>('usb');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock settings state
  const [settings, setSettings] = useState({
    portName: 'COM1',
    bluetoothAddress: '',
    paperWidth: '58mm',
    autoCut: true,
  });

  const handleTestConnection = async () => {
    setIsConnecting(true);
    setError(null);

    // Simulate connection attempt
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Randomly simulate success or failure for demonstration
      const randomSuccess = Math.random() > 0.3;
      
      if (!randomSuccess) {
        throw new Error("Gagal terhubung ke printer. Pastikan perangkat menyala dan port benar.");
      }

      setIsConnected(true);
      toast.success("Berhasil terhubung ke printer!");
    } catch (err: any) {
      setIsConnected(false);
      setError(err.message || "Terjadi kesalahan koneksi");
      toast.error("Koneksi gagal");
    } finally {
      setIsConnecting(false);
    }
  };

  const handleSave = () => {
    if (!isConnected && connectionType !== 'network') {
      toast.warning("Simpan konfigurasi meski printer belum terhubung?");
    }
    // Simulate save
    toast.success("Pengaturan printer disimpan");
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Pengaturan Printer Struk</h3>
        <p className="text-sm text-slate-500">Konfigurasi koneksi printer untuk mencetak struk TBS.</p>
      </div>

      <div className="grid gap-6">
        {/* Connection Card */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Printer className="w-5 h-5 text-emerald-600" />
              <CardTitle className="text-base font-semibold">Koneksi Printer</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            
            {/* Status Indicator */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-slate-300'}`} />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-slate-700">Status Koneksi</span>
                  <span className="text-xs text-slate-500">{isConnected ? 'Terhubung' : 'Terputus'}</span>
                </div>
              </div>
              <Button 
                variant={isConnected ? "outline" : "default"} 
                size="sm"
                onClick={handleTestConnection}
                disabled={isConnecting}
                className={isConnected ? "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700" : "bg-emerald-600 hover:bg-emerald-700"}
              >
                {isConnecting ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : isConnected ? (
                   "Putuskan"
                ) : (
                  "Tes Koneksi"
                )}
                 {isConnecting ? "Menghubungkan..." : isConnected ? "" : "Hubungkan"}
              </Button>
            </div>

            {/* Error Message */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Gagal Terhubung</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Tipe Koneksi</Label>
                <Select 
                  value={connectionType} 
                  onValueChange={(v: any) => {
                    setConnectionType(v);
                    setIsConnected(false);
                    setError(null);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe koneksi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usb">
                      <div className="flex items-center gap-2">
                        <Usb className="w-4 h-4" />
                        <span>USB / Serial Port</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="bluetooth">
                      <div className="flex items-center gap-2">
                        <Bluetooth className="w-4 h-4" />
                        <span>Bluetooth</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="network">Network / LAN</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {connectionType === 'usb' && (
                 <div className="space-y-2">
                  <Label>Port Name</Label>
                  <Input 
                    placeholder="COM1, LPT1, /dev/usb/lp0" 
                    value={settings.portName}
                    onChange={(e) => setSettings({...settings, portName: e.target.value})} 
                  />
                  <p className="text-[10px] text-slate-500">Pastikan nama port sesuai dengan Device Manager.</p>
                </div>
              )}

              {connectionType === 'bluetooth' && (
                 <div className="space-y-2">
                  <Label>Bluetooth Address / Name</Label>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Contoh: RPP02N atau 00:11:22:33:44:55" 
                      value={settings.bluetoothAddress}
                      onChange={(e) => setSettings({...settings, bluetoothAddress: e.target.value})}
                    />
                     <Button variant="outline" size="icon" title="Scan Bluetooth (Fitur Browser terbatas)">
                        <Bluetooth className="w-4 h-4" />
                     </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Paper Settings */}
        <Card className="border-slate-200 shadow-sm">
           <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
             <CardTitle className="text-base font-semibold">Preferensi Cetak</CardTitle>
           </CardHeader>
           <CardContent className="pt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Ukuran Kertas</Label>
                  <Select 
                    value={settings.paperWidth} 
                    onValueChange={(v) => setSettings({...settings, paperWidth: v})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="58mm">58mm (Receipt Kecil)</SelectItem>
                      <SelectItem value="80mm">80mm (Receipt Standar)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between border p-3 rounded-md">
                  <div className="space-y-0.5">
                    <Label className="text-base">Auto Cut</Label>
                    <p className="text-xs text-slate-500">Potong kertas otomatis setelah cetak selesai</p>
                  </div>
                  <Switch 
                     checked={settings.autoCut}
                     onCheckedChange={(c: boolean) => setSettings({...settings, autoCut: c})}
                  />
                </div>
              </div>
           </CardContent>
        </Card>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => toast.info("Mencetak test page...")}>
            Test Print
          </Button>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            Simpan Konfigurasi
          </Button>
        </div>
      </div>
    </div>
  );
}
