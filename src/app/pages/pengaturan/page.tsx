"use client";

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { GeneralSetting } from './components/GeneralSetting';
import { WeightSetting } from './components/WeightSetting';
import { PricingRules } from './components/PricingRules';
import { DataSetting } from './components/DataSetting';
import { KalibrasiSetting } from './components/KalibrasiSetting';
import { PrinterSetting } from './components/PrinterSetting';
import { WeigherProfileSetting } from './components/WeigherProfileSetting';
import { settingsMenu } from './components/ui/constants';

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'general';

  return (
    <>
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-300 px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {settingsMenu.find(m => m.id === activeTab)?.label}
          </h1>
          <p className="text-xs text-slate-500">
            Terakhir diubah: 14 Jan 2026 • 23:35
          </p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 px-6 gap-2">
          Simpan Perubahan
        </Button>
      </header>

      <div className="p-8 max-w-5xl">
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          {activeTab === 'general' && <GeneralSetting />}
          {activeTab === 'profile' && <WeigherProfileSetting />}
          {activeTab === 'printer' && <PrinterSetting />}
          {activeTab === 'weight' && <WeightSetting />}
          {activeTab === 'pricing' && <PricingRules />}
          {activeTab === 'data' && <DataSetting />}
          {activeTab === 'kalibrasi' && <KalibrasiSetting />}
        </div>
      </div>
    </>
  );
}