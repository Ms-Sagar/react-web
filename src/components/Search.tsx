import { useState, useRef, useEffect } from 'react';

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function Search({ value, onChange, placeholder = 'Search...', icon }: SearchProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFocused && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFocused]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsFocused(false);
      onChange('');
    }
  };

  return (
    <div
      className={`relative transition-all duration-300 ${
        isFocused ? 'scale-105' : 'scale-100'
      } ${isFocused ? 'shadow-xl shadow-cyan-500/20' : ''}`}
    >
      <div
        className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          isFocused
            ? 'border-cyan-400/50 bg-slate-900/80 shadow-lg shadow-cyan-500/20'
            : 'border-white/10 bg-slate-900/60'
        }`}
      >
        {icon && <span className="text-slate-400">{icon}</span>}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => !value && setIsFocused(false)}
          placeholder={placeholder}
          className="bg-transparent border-none outline-none text-slate-200 placeholder-slate-500 text-sm w-full"
        />
        {value && (
          <button
            onClick={() => {
              onChange('');
              setIsFocused(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 hover:scale-110 transition-transform"
          >
            ×
          </button>
        )}
      </div>

      {/* Search glow effect */}
      {isFocused && (
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-xl -z-10" />
      )}
    </div>
  );
}