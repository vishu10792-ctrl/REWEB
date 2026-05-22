"use client";

import { useState } from 'react';
import { Calculator } from 'lucide-react';

export function EmiCalculator({ defaultPropertyPrice }: { defaultPropertyPrice: number }) {
  const [loanAmount, setLoanAmount] = useState<number>(defaultPropertyPrice * 0.8); // Default 80% loan
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(20);

  const calculateEmi = () => {
    const p = loanAmount;
    const r = (interestRate / 12) / 100;
    const n = tenure * 12;
    if (p === 0 || r === 0 || n === 0) return 0;
    const emi = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    return Math.round(emi);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
     <div className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm mt-12">
        <div className="flex items-center mb-6">
           <Calculator className="w-6 h-6 mr-3 text-[var(--color-gold-500)]" />
           <h2 className="font-serif text-2xl font-bold text-stone-900">EMI Calculator</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="space-y-6">
              <div>
                 <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-stone-700">Loan Amount</label>
                    <span className="font-bold text-stone-900">{formatCurrency(loanAmount)}</span>
                 </div>
                 <input 
                    type="range" 
                    min={100000} 
                    max={defaultPropertyPrice} 
                    step={100000}
                    value={loanAmount} 
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-[var(--color-gold-500)]"
                 />
              </div>

              <div>
                 <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-stone-700">Interest Rate (% p.a.)</label>
                    <span className="font-bold text-stone-900">{interestRate}%</span>
                 </div>
                 <input 
                    type="range" 
                    min={5} 
                    max={15} 
                    step={0.1}
                    value={interestRate} 
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-[var(--color-gold-500)]"
                 />
              </div>

              <div>
                 <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-stone-700">Loan Tenure (Years)</label>
                    <span className="font-bold text-stone-900">{tenure} Years</span>
                 </div>
                 <input 
                    type="range" 
                    min={1} 
                    max={30} 
                    step={1}
                    value={tenure} 
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full accent-[var(--color-gold-500)]"
                 />
              </div>
           </div>

           <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 flex flex-col justify-center items-center text-center">
              <div className="text-stone-500 font-medium tracking-wider text-sm uppercase mb-2">Equated Monthly Installment</div>
              <div className="font-serif text-5xl font-bold text-[var(--color-gold-600)] mb-4">{formatCurrency(calculateEmi())}</div>
              <div className="grid grid-cols-2 gap-4 w-full text-sm mt-6 border-t border-stone-200 pt-4">
                 <div>
                    <div className="text-stone-500 mb-1">Principal</div>
                    <div className="font-bold text-stone-900">{formatCurrency(loanAmount)}</div>
                 </div>
                 <div>
                    <div className="text-stone-500 mb-1">Total Interest</div>
                    <div className="font-bold text-stone-900">{formatCurrency((calculateEmi() * tenure * 12) - loanAmount)}</div>
                 </div>
              </div>
           </div>
        </div>
     </div>
  );
}
