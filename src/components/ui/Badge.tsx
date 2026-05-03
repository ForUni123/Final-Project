import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'zinc' | 'emerald' | 'amber' | 'rose' | 'indigo';
}

const tones = {
  zinc: 'bg-zinc-100 text-zinc-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-800',
  rose: 'bg-rose-100 text-rose-700',
  indigo: 'bg-indigo-100 text-indigo-700'
};

export const Badge = ({ children, tone = 'zinc' }: BadgeProps) => {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};
