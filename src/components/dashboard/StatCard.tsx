import { ReactNode } from 'react';
import { Card } from '../ui/Card';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  detail?: string;
  accent?: string;
}

export const StatCard = ({ label, value, icon, detail, accent = 'bg-zinc-100 text-zinc-700' }: StatCardProps) => {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-zinc-950">{value}</p>
          {detail ? <p className="mt-2 text-sm text-zinc-500">{detail}</p> : null}
        </div>
        <div className={`rounded-md p-2.5 ${accent}`}>{icon}</div>
      </div>
    </Card>
  );
};
