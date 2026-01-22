"use client";

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ChevronRight, HelpCircle, ShieldCheck, ExternalLink } from 'lucide-react';
import { settingsMenu } from './constants';

export function Sidebar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeTab = searchParams.get('tab') || 'general';

  const handleTabChange = (tabId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tabId);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <aside className="w-64 shrink-0 bg-slate-50 border-r border-slate-200 flex flex-col h-full overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">
          Konfigurasi
        </h2>
        <nav className="space-y-1">
          {settingsMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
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

      {/* Support Section */}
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
  );
}
