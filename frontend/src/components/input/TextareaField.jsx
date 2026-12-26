import { AlertCircle } from 'lucide-react';

const TextareaField = ({
  label,
  id,
  placeholder,
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  rows = 6,
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-emerald-50"
        >
          {label}
          {required && <span className="ml-1 text-red-400">*</span>}
        </label>
      )}

      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={`min-h-[150px] w-full resize-y rounded-xl border bg-[#060F0B]/85 px-3.5 py-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
          error
            ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
            : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
        }`}
        {...props}
      />

      {error && (
        <div className="flex items-center gap-1.5 text-xs font-medium text-red-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {helperText && !error && (
        <p className="text-xs text-emerald-100/50">{helperText}</p>
      )}
    </div>
  );
};

export default TextareaField;