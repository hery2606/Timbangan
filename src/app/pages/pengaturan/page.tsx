"use client";

import { useState } from 'react';
import { 
  Settings2, 
  Scale, 
  Tag, 
  Database,
  Settings2Icon, 
  ChevronRight,
  ShieldCheck,
  LayoutDashboard,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// Import Komponen Konten
import { GeneralSetting } from './components/GeneralSetting';
import { WeightSetting } from './components/WeightSetting';
import { PricingRules } from './components/PricingRules';
import { DataSetting } from './components/DataSetting';
import { KalibrasiSetting } from './components/KalibrasiSetting';

const settingsMenu = [
  {
    id: "general",
    label: "Umum",
    icon: LayoutDashboard,
  },
  {
    id: "weight",
    label: "Timbangan",
    icon: Scale,
  },
  {
    id: "pricing",
    label: "Aturan Harga",
    icon: Tag,
 
  },
  {
    id: "data",
    label: "Data & Backup",
    icon: Database,
  
  },
  {
    id: "kalibrasi",
    label: "Kalibrasi",
    icon: Settings2Icon,
  
  },
];

export default function SettingsLayout() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    // Container utama menggunakan h-screen agar tidak scroll body, tapi scroll area konten saja
    <div className="flex max-h-screen  overflow-hidden text-slate-900">
      {/* SIDEBAR 2: PENGATURAN (KHUSUS) */}
      <aside className="w-64 shrink-0 bg-slate-50 border-r border-slate-200 flex flex-col sticky top-0 h-[92vh]">
        <div className="p-6">
          <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">
            Konfigurasi
          </h2>
          <nav className="space-y-1">
            {settingsMenu.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors relative group",
                  activeTab === item.id 
                    ? "bg-emerald-600 text-white shadow-emerald-200/50 shadow-sm" 
                    : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 shrink-0",
                  activeTab === item.id ? "text-white" : "text-slate-400"
                )} />
                <div className="flex flex-col items-start leading-tight">
                  <span>{item.label}</span>
                  <span className={cn(
                    "text-[10px] font-normal opacity-80",
                    activeTab === item.id ? "text-emerald-100" : "text-slate-400"
                  )}>
                    
                  </span>
                </div>
                {activeTab === item.id && (
                  <div className="absolute right-2">
                    <ChevronRight className="h-3 w-3 opacity-50" />
                  </div>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Support Section di bawah sidebar ke-2 */}
        <div className="mt-auto p-6 border-t border-slate-200 space-y-4">
          <div className="flex flex-col gap-3">
             <div className="flex items-center gap-2 text-xs text-slate-500 hover:text-emerald-600 cursor-pointer transition-colors group">
                <HelpCircle className="h-4 w-4" />
                <span>Dokumentasi API</span>
                <ExternalLink className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100" />
             </div>
             <div className="flex items-center gap-2 text-xs text-slate-500 hover:text-emerald-600 cursor-pointer transition-colors group">
                <ShieldCheck className="h-4 w-4" />
                <span>Status Sistem</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 ml-auto" />
             </div>
          </div>
        </div>
      </aside>

      {/* AREA KONTEN UTAMA */}
      <main className="flex-1 overflow-y-auto  scroll-smooth">
        {/* Header Konten yang Sticky */}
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

        {/* Inner Content */}
        <div className="p-8 max-w-5xl">
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            {activeTab === 'general' && <GeneralSetting />}
            {activeTab === 'weight' && <WeightSetting />}
            {activeTab === 'pricing' && <PricingRules />}
            {activeTab === 'data' && <DataSetting />}
            {activeTab === 'kalibrasi' && <KalibrasiSetting />}

          </div>

        </div>
      </main>
    </div>
  );
}