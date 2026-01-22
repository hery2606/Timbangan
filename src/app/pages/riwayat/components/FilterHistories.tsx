'use client';

import { useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface FilterHistoriesProps {
  onFilterChange?: (filters: FilterValues) => void;
}

interface FilterValues {
  dateFrom?: Date;
  dateTo?: Date;
  mode?: 'semua' | 'otomatis' | 'manual';
  searchQuery?: string;
}

export default function FilterHistories({ onFilterChange }: FilterHistoriesProps) {
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [selectedMode, setSelectedMode] = useState<'semua' | 'otomatis' | 'manual'>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const handleModeChange = (mode: 'semua' | 'otomatis' | 'manual') => {
    setSelectedMode(mode);
    onFilterChange?.({
      dateFrom,
      dateTo,
      mode,
      searchQuery,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onFilterChange?.({
      dateFrom,
      dateTo,
      mode: selectedMode,
      searchQuery: value,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Date Range - From */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Dari tanggal
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dateFrom && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: id }) : "25/10/2023"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={dateFrom}
                  onSelect={setDateFrom}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Date Range - To */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Sampai tanggal
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dateTo && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: id }) : "25/10/2023"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={dateTo}
                  onSelect={setDateTo}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Mode Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Mode timbang
            </label>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedMode === 'semua' ? 'default' : 'outline'}
                className={cn(
                  "cursor-pointer px-3 py-1.5 text-xs font-medium",
                  selectedMode === 'semua' && "bg-emerald-600 hover:bg-emerald-700"
                )}
                onClick={() => handleModeChange('semua')}
              >
                Semua
              </Badge>
              <Badge
                variant={selectedMode === 'otomatis' ? 'default' : 'outline'}
                className={cn(
                  "cursor-pointer px-3 py-1.5 text-xs font-medium",
                  selectedMode === 'otomatis' && "bg-emerald-600 hover:bg-emerald-700"
                )}
                onClick={() => handleModeChange('otomatis')}
              >
                Otomatis
              </Badge>
              <Badge
                variant={selectedMode === 'manual' ? 'default' : 'outline'}
                className={cn(
                  "cursor-pointer px-3 py-1.5 text-xs font-medium",
                  selectedMode === 'manual' && "bg-emerald-600 hover:bg-emerald-700"
                )}
                onClick={() => handleModeChange('manual')}
              >
                Manual
              </Badge>
            </div>
          </div>

          {/* Search */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Cari plat / supir
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
