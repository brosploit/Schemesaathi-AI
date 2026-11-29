import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DisclaimerBanner() {
  const { t } = useApp();

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex items-start sm:items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-snug">
          <strong className="text-amber-900 font-bold">नागरिकांसाठी महत्त्वाची सूचना:</strong>{' '}
          <span className="text-slate-700">{t.disclaimer}</span>
        </p>
      </div>
    </div>
  );
}
