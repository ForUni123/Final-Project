import { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const Textarea = ({ label, className = '', ...props }: TextareaProps) => {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-zinc-700">
      {label}
      <textarea
        className={`min-h-24 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 ${className}`}
        {...props}
      />
    </label>
  );
};
