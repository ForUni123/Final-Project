import { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export const Select = ({ label, className = '', children, ...props }: SelectProps) => {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-zinc-700">
      {label}
      <select
        className={`min-h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
};
