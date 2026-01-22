'use client';

import { AlertCircle, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface NotificationItem {
  type: 'error' | 'info';
  title: string;
  description: string;
}

interface NotificationProps {
  notifications?: NotificationItem[];
}

export default function Notification({ notifications }: NotificationProps) {
  const defaultNotifications: NotificationItem[] = [
    {
      type: 'error',
      title: 'Timbangan Tidak Terhubung',
      description: 'Cek kabel koneksi serial atau restart indikator timbangan.',
    },
    {
      type: 'info',
      title: 'Aturan Harga Aktif',
      description: 'Harga dasar: Rp 4.500/kg\nPotongan air: 2%',
    },
  ];

  const items = notifications || defaultNotifications;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">
          Notifikasi & Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item, index) => (
          <Alert
            key={index}
            variant={item.type === 'error' ? 'destructive' : 'default'}
            className={
              item.type === 'error'
                ? 'bg-red-50 border-red-200'
                : 'bg-blue-50 border-blue-200'
            }
          >
            {item.type === 'error' ? (
              <AlertCircle className="h-5 w-5 text-red-600" />
            ) : (
              <Tag className="h-5 w-5 text-blue-600" />
            )}
            <AlertTitle
              className={
                item.type === 'error' ? 'text-red-800' : 'text-blue-800'
              }
            >
              {item.title}
            </AlertTitle>
            <AlertDescription
              className={
                item.type === 'error' ? 'text-red-700' : 'text-blue-700'
              }
            >
              {item.description}
            </AlertDescription>
          </Alert>
        ))}
      </CardContent>
    </Card>
  );
}
