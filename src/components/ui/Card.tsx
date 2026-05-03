import { ReactNode } from 'react';

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  return <div className={`rounded-lg border border-zinc-200 bg-white shadow-soft ${className}`}>{children}</div>;
};
