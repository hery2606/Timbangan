"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { OriginalDataCard } from './components/OriginalDataCard';
import { ReasonForm } from './components/ReasonForm';
import { CorrectionForm } from './components/CorrectionForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save, X } from 'lucide-react';
import { toast } from 'sonner';

export default function KoreksiPage() {
  const router = useRouter();
  const [reason, setReason] = useState<string>('');
  const [correctionData, setCorrectionData] = useState<any>(null);

  const handleCancel = () => {
    if (confirm('Apakah Anda yakin ingin membatalkan koreksi? Semua perubahan akan hilang.')) {
      router.back();
    }
  };

  const handleSave = () => {
    if (!reason.trim()) {
      toast.error('Alasan koreksi wajib diisi!');
      return;
    }

    // TODO: Implement save logic here
    console.log('Saving correction:', {
      reason,
      correctionData,
    });

    toast.success('Koreksi berhasil disimpan!', {
      description: 'Perubahan transaksi telah dicatat.'
    });
    router.push('/transaksi'); // atau route yang sesuai
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Koreksi Transaksi</h1>
                <p className="text-sm text-gray-500">
                  Lakukan perubahan data transaksi dengan hati-hati
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="gap-2"
              >
                <X className="h-4 w-4" />
                Batal
              </Button>
              <Button
                onClick={handleSave}
                className="gap-2"
              >
                <Save className="h-4 w-4" />
                Simpan Koreksi
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 space-y-6">
        {/* Original Data Card */}
        <OriginalDataCard />

        {/* Reason Form */}
        <ReasonForm onReasonChange={setReason} />

        {/* Correction Form */}
        <CorrectionForm onSubmit={setCorrectionData} />
      </div>
    </div>
  );
}