"use client";

import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export function MortgageCalculator({ price }: { price: number }) {
  const [downPercent, setDownPercent] = useState<number[]>([20]);
  const [rate, setRate] = useState<number[]>([6.2]);
  const [years, setYears] = useState<number[]>([30]);

  const monthly = useMemo(() => {
    const principal = price * (1 - downPercent[0] / 100);
    const monthlyRate = rate[0] / 100 / 12;
    const total = years[0] * 12;
    if (monthlyRate === 0) return principal / total;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, total)) / (Math.pow(1 + monthlyRate, total) - 1);
  }, [price, downPercent, rate, years]);

  return (
    <div className="space-y-5 rounded-2xl border bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">Mortgage Estimate (mock)</h3>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <Label>Down payment</Label>
          <span>{downPercent[0]}%</span>
        </div>
        <Slider value={downPercent} min={5} max={60} step={1} onValueChange={(v) => setDownPercent(v as number[])} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <Label>Interest rate</Label>
          <span>{rate[0].toFixed(1)}%</span>
        </div>
        <Slider value={rate} min={2} max={12} step={0.1} onValueChange={(v) => setRate(v as number[])} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <Label>Loan term</Label>
          <span>{years[0]} years</span>
        </div>
        <Slider value={years} min={10} max={35} step={5} onValueChange={(v) => setYears(v as number[])} />
      </div>
      <div className="rounded-xl bg-slate-50 p-4 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Estimated monthly</p>
        <p className="mt-1 text-2xl font-semibold text-slate-900">${Math.round(monthly).toLocaleString()}/mo</p>
        <p className="mt-1 text-xs text-slate-500">Estimate only. Actual terms vary by lender.</p>
      </div>
    </div>
  );
}

