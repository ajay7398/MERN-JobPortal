import { AlertCircle } from 'lucide-react';

const InputField = ({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  icon: Icon,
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

      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Icon
              className={`h-4 w-4 ${
                error ? 'text-red-400' : 'text-emerald-200/50'
              }`}
            />
          </div>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={`w-full ${
            Icon ? 'pl-10' : 'pl-3.5'
          } pr-3.5 py-2.5 rounded-xl border bg-[#060F0B]/85 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
            error
              ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
              : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
          }`}
          {...props}
        />
      </div>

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

export default InputField;