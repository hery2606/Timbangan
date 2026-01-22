'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Scale, 
  History, 
  FileEdit, 
  Settings, 
  Database, 
  LogOut 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Dashboard', path: '/pages/dashboard', icon: LayoutDashboard },
  { name: 'Timbang', path: '/pages/timbangan', icon: Scale },
  { name: 'Koreksi Timbang', path: '/pages/koreksi', icon: FileEdit },
  { name: 'Riwayat Timbang', path: '/pages/riwayat', icon: History },
  { name: 'Pengaturan', path: '/pages/pengaturan', icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-emerald-700 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
          <Scale className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-base leading-tight">Timbangan</h1>
          <h2 className="text-sm leading-tight text-emerald-200">Kelompok Tani</h2>
        </div>
      </div>

      <Separator className="bg-emerald-600" />

      {/* Menu Items */}
      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-4 px-3 ">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            
            return (
              <Button
                key={item.path}
                variant="ghost"
                asChild
                className={cn(
                  "w-full justify-start gap-3   text-white hover:bg-emerald-600 hover:text-white",
                  isActive && "bg-emerald-600 border-l-4 border-emerald-400 rounded-l-none"
                )}
              >
                <Link href={item.path}>
                  <Icon className="w-5 h-5" />
                  <span className="text-base">{item.name}</span>
                </Link>
              </Button>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Logout Button */}
      <div>
        <Separator className="bg-emerald-600" />
        <div className="p-2">
          <Button
            variant="ghost"
            onClick={() => {
              // Add logout logic here
              console.log('Logout clicked');
            }}
            className="w-full justify-start gap-3 text-white hover:bg-emerald-600 hover:text-white"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Keluar</span>
          </Button>
        </div>
      </div>
    </aside>
  );
}
