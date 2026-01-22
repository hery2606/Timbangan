"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Edit3, 
  Plus, 
  CheckCircle2, 
  Percent,
  Calendar,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PriceRule {
  id: string;
  title: string;
  discount: number;
  price: number;
  isActive: boolean;
}

interface PricingRulesProps {
  onEdit?: (rule: PriceRule) => void;
  onAdd?: () => void;
}

export function PricingRules({ onEdit, onAdd }: PricingRulesProps) {
  const [rules, setRules] = useState<PriceRule[]>([
    {
      id: "1",
      title: "Harga Reguler Oktober 2023",
      discount: 3.0,
      price: 2450,
      isActive: true,
    },
    {
      id: "2",
      title: "Harga Hujan / Basah",
      discount: 5.0,
      price: 2400,
      isActive: false,
    },
    {
      id: "3",
      title: "Harga September Akhir",
      discount: 2.5,
      price: 2300,
      isActive: false,
    },
  ]);

  const handleSetActive = (ruleId: string) => {
    setRules(
      rules.map((rule) => ({
        ...rule,
        isActive: rule.id === ruleId,
      }))
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 bg-white p-8 rounded-lg shadow-sm">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            Manajemen Harga & Potongan
          </h2>
          <p className="text-slate-500 mt-1 text-sm">
            Pilih atau buat aturan harga yang berlaku untuk transaksi hari ini.
          </p>
        </div>
        <Button 
          onClick={onAdd} 
          className="bg-emerald-600 hover:bg-emerald-700 shadow-sm gap-2 h-11 px-5"
        >
          <Plus className="h-4 w-4" />
          Tambah Aturan Baru
        </Button>
      </div>

      {/* Rules List */}
      <div className="grid grid-cols-1 gap-4">
        {rules.map((rule) => (
          <Card
            key={rule.id}
            className={cn(
              "transition-all duration-200 border-2 overflow-hidden",
              rule.isActive 
                ? "border-emerald-500 shadow-md ring-1 ring-emerald-500/20" 
                : "border-slate-200 hover:border-slate-300 shadow-sm"
            )}
          >
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row md:items-stretch">
                
                {/* Status Indicator Area */}
                <div className={cn(
                  "w-full md:w-2 flex items-center justify-center",
                  rule.isActive ? "bg-emerald-500" : "bg-slate-200"
                )} />

                <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* Title & Info */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className={cn(
                        "text-lg font-bold",
                        rule.isActive ? "text-emerald-900" : "text-slate-700"
                      )}>
                        {rule.title}
                      </h4>
                      {rule.isActive && (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 px-3 py-0.5 rounded-full">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Aktif Digunakan
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 text-sm">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> Terakhir diupdate: 12 Jan 2026
                      </span>
                    </div>
                  </div>

                  {/* Pricing Values */}
                  <div className="flex items-center gap-8 md:gap-12">
                    <div className="text-center md:text-right">
                      <p className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">Potongan</p>
                      <div className="flex items-center justify-center md:justify-end gap-1 text-slate-900 font-black text-xl">
                        <Percent className="h-4 w-4 text-slate-400" />
                        {rule.discount.toFixed(1)}
                      </div>
                    </div>

                    <div className="text-center md:text-right min-w-30">
                      <p className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">Harga Per Kg</p>
                      <div className={cn(
                        "font-black text-2xl tracking-tight",
                        rule.isActive ? "text-emerald-600" : "text-slate-900"
                      )}>
                        <span className="text-sm font-bold mr-1 opacity-50 text-slate-500">Rp</span>
                        {rule.price.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 border-t md:border-t-0 pt-4 md:pt-0">
                    {!rule.isActive ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetActive(rule.id)}
                        className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 font-semibold"
                      >
                        Gunakan Aturan
                      </Button>
                    ) : (
                      <div className="px-3 py-1 flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 rounded-md border border-emerald-100">
                         Ready
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(rule)}
                      className="text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Warning Alert */}
      <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg flex gap-3 items-center">
        <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
          <ChevronRight className="h-5 w-5 text-amber-600" />
        </div>
        <p className="text-sm text-amber-800 leading-tight">
          <strong>Perhatian:</strong> Pastikan harga yang aktif sesuai dengan papan harga fisik di depan RAM. Perubahan harga akan langsung berpengaruh pada tiket timbang yang sedang dibuat.
        </p>
      </div>
    </div>
  );
}