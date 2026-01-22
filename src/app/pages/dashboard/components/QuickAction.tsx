'use client';

import { PlusCircle, Printer, SlidersHorizontal, UserPlus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface QuickActionItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  variant?: 'default' | 'secondary';
}

interface QuickActionProps {
  actions?: QuickActionItem[];
}

export default function QuickAction({ actions }: QuickActionProps) {
  const router = useRouter();
  const defaultActions: QuickActionItem[] = [
    {
      title: 'Timbang Baru',
      icon: PlusCircle,
      onClick: () => router.push('/pages/timbangan'),
      variant: 'default',
    },
    {
      title: 'Cetak Laporan',
      icon: Printer,
      onClick: () => console.log('Cetak Laporan'),
      variant: 'secondary',
    },
    {
      title: 'Kalibrasi',
      icon: SlidersHorizontal,
      onClick: () => router.push('/pages/pengaturan?tab=kalibrasi'),
      variant: 'secondary',
    },
    {
      title: 'Tambah Petani',
      icon: UserPlus,
      onClick: () => console.log('Tambah Petani'),
      variant: 'secondary',
    },
  ];

  const items = actions || defaultActions;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          Aksi Cepat
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {items.map((action, index) => {
            const Icon = action.icon;
            const isPrimary = action.variant === 'default';
            
            return (
              <Button
                key={index}
                variant={action.variant || 'secondary'}
                onClick={action.onClick}
                className={`h-auto flex-col gap-3 p-6 ${
                  isPrimary
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                }`}
              >
                <Icon className={`w-8 h-8 ${isPrimary ? 'text-white' : 'text-emerald-600'}`} />
                <span className="font-medium text-sm">{action.title}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
