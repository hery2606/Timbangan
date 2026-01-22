'use client';

import { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CardDetailProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
}

export default function CardDetail({
  title,
  value,
  unit,
  icon: Icon,
  iconBgColor = 'bg-blue-100',
  iconColor = 'text-blue-600',
}: CardDetailProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <CardTitle className="text-sm font-medium text-gray-600">
            {title}
          </CardTitle>
          <div className={`p-2.5 rounded-lg ${iconBgColor}`}>
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </div>
        </div>
        
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-3xl font-bold text-gray-900">
            {typeof value === 'number' 
              ? value.toLocaleString('id-ID')
              : value
            }
          </span>
          <span className="text-base text-gray-500 font-medium">{unit}</span>
        </div>
      </CardContent>
    </Card>
  );
}
