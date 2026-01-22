'use client';

import { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface AppHeaderProps {
  title?: string;
  weighMode?: 'BRUTO' | 'NETTO' | 'TARA';
  operationMode?: 'OTOMATIS' | 'MANUAL';
  scaleStatus?: 'TERHUBUNG' | 'TERPUTUS';
  userName?: string;
  userRole?: string;
}

export default function AppHeader({
  title = 'Timbangan Utama',
  weighMode = 'BRUTO',
  operationMode = 'OTOMATIS',
  scaleStatus = 'TERHUBUNG',
  userName = 'Budi Santoso',
  userRole = 'Operator',
}: AppHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    });
  };

  const getStatusVariant = (status: string) => {
    if (status === 'TERPUTUS') return 'destructive';
    return 'default';
  };

  return (
    <header className="bg-white border-b-2 border-gray-200 px-9 py-4 flex items-center justify-between shadow-lg">
      {/* Left Section - Title and Status Badges */}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
        
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-500 hover:bg-orange-600">
            WEIGH IN - {weighMode}
          </Badge>
          <Badge className="bg-cyan-500 hover:bg-cyan-600">
            MODE - {operationMode}
          </Badge>
          <Badge 
            variant={getStatusVariant(scaleStatus)}
            className={scaleStatus === 'TERHUBUNG' ? 'bg-green-500 hover:bg-green-600' : ''}
          >
            TIMBANGAN - {scaleStatus}
          </Badge>
        </div>
      </div>

      {/* Right Section - Time, Date, and User Info */}
      <div className="flex items-center gap-6">
        {/* Time and Date */}
        <div className="text-right">
          <div className="text-base font-semibold text-gray-800">
            {formatTime(currentTime)} WIB
          </div>
          <div className="text-xs text-gray-500">
            {formatDate(currentTime)}
          </div>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium text-gray-800">{userName}</div>
            <div className="text-xs text-gray-500">{userRole}</div>
          </div>
          <Avatar>
            <AvatarImage src="" alt={userName} />
            <AvatarFallback className="bg-gray-300">
              <User className="w-6 h-6 text-gray-600" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
