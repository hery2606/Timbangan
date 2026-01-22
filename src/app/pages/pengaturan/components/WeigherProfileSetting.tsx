"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { UserCircle, KeyRound, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function WeigherProfileSetting() {
  const [loading, setLoading] = useState(false);
  
  // Mock user data
  const [profile, setProfile] = useState({
    name: 'Budi Santoso',
    nik: '1234567890123456',
    phone: '081234567890',
    role: 'Operator Timbangan'
  });

  const [security, setSecurity] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Data profil berhasil diperbarui");
    setLoading(false);
  };

  const handleChangePin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (security.newPin !== security.confirmPin) {
      toast.error("PIN Baru tidak cocok");
      return;
    }

    if (security.newPin.length < 6) {
        toast.error("PIN harus 6 digit");
        return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("PIN keamanan berhasil diubah");
    setSecurity({ currentPin: '', newPin: '', confirmPin: '' });
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Profile Penimbang</h3>
        <p className="text-sm text-slate-500">Kelola informasi pribadi dan keamanan akun operator.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Personal Info Card */}
        <Card className="border-slate-200 shadow-sm md:col-span-1">
          <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <UserCircle className="w-5 h-5 text-emerald-600" />
              <CardTitle className="text-base font-semibold">Informasi Pribadi</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label>NIK / ID Karyawan</Label>
                <Input 
                   value={profile.nik}
                   disabled
                   className="bg-slate-50 text-slate-500"
                />
                <p className="text-[10px] text-slate-500">NIK tidak dapat diubah. Hubungi admin untuk perubahan.</p>
              </div>

               <div className="space-y-2">
                <Label>Nomor Telepon</Label>
                <Input 
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  type="tel"
                />
              </div>

              <div className="space-y-2">
                <Label>Role Akses</Label>
                <div className="flex">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 px-3 py-1">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        {profile.role}
                    </Badge>
                </div>
              </div>

              <div className="pt-2">
                 <Button type="submit" disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    {loading ? "Menyimpan..." : "Simpan Perubahan"}
                 </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Security Card */}
        <Card className="border-slate-200 shadow-sm md:col-span-1 h-fit">
           <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-emerald-600" />
              <CardTitle className="text-base font-semibold">Keamanan & PIN</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
             <form onSubmit={handleChangePin} className="space-y-4">
                <div className="space-y-2">
                    <Label>PIN Saat Ini</Label>
                    <Input 
                        type="password"
                        placeholder="******"
                        value={security.currentPin}
                        onChange={(e) => setSecurity({...security, currentPin: e.target.value})}
                        maxLength={6}
                    />
                </div>
                <div className="space-y-2">
                    <Label>PIN Baru (6 Digit)</Label>
                    <Input 
                        type="password"
                         placeholder="******"
                        value={security.newPin}
                        onChange={(e) => setSecurity({...security, newPin: e.target.value})}
                        maxLength={6}
                    />
                </div>
                <div className="space-y-2">
                    <Label>Konfirmasi PIN Baru</Label>
                    <Input 
                        type="password"
                         placeholder="******"
                        value={security.confirmPin}
                        onChange={(e) => setSecurity({...security, confirmPin: e.target.value})}
                        maxLength={6}
                    />
                </div>
                
                <div className="pt-2">
                     <Button type="submit" variant="outline" disabled={loading} className="w-full">
                        Update PIN
                     </Button>
                </div>
             </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
