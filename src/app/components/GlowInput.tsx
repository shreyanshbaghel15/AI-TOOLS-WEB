import { forwardRef, useState, InputHTMLAttributes } from 'react';

interface GlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  glowColor?: string;
}

export const GlowInput = forwardRef<HTMLInputElement, GlowInputProps>(
  ({ label, error, icon, glowColor = '#a855f7', className = '', ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1.5 text-sm" style={{ color: focused ? glowColor : '#94a3b8' }}>
            {label}
          </label>
        )}
        <div
          className="relative rounded-xl overflow-hidden transition-all duration-300"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${focused ? glowColor : 'rgba(255, 255, 255, 0.1)'}`,
            boxShadow: focused
              ? `0 0 0 2px ${glowColor}33, 0 0 20px ${glowColor}44`
              : 'none',
          }}
        >
          {icon && (
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: focused ? glowColor : '#64748b' }}
            >
              {icon}
            </div>
          )}
          <input
            ref={ref}
            {...props}
            onFocus={e => { setFocused(true); props.onFocus?.(e); }}
            onBlur={e => { setFocused(false); props.onBlur?.(e); }}
            className={`w-full bg-transparent px-4 py-3 text-slate-200 placeholder-slate-600 outline-none ${icon ? 'pl-10' : ''} ${className}`}
            style={{ caretColor: glowColor }}
          />
        </div>
        {error && (
          <p className="mt-1 text-xs" style={{ color: '#f87171' }}>{error}</p>
        )}
      </div>
    );
  }
);

GlowInput.displayName = 'GlowInput';

interface GlowTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  glowColor?: string;
}

export const GlowTextarea = forwardRef<HTMLTextAreaElement, GlowTextareaProps>(
  ({ label, error, glowColor = '#a855f7', className = '', ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1.5 text-sm" style={{ color: focused ? glowColor : '#94a3b8' }}>
            {label}
          </label>
        )}
        <div
          className="relative rounded-xl overflow-hidden transition-all duration-300"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${focused ? glowColor : 'rgba(255, 255, 255, 0.1)'}`,
            boxShadow: focused
              ? `0 0 0 2px ${glowColor}33, 0 0 20px ${glowColor}44`
              : 'none',
          }}
        >
          <textarea
            ref={ref}
            {...props}
            onFocus={e => { setFocused(true); props.onFocus?.(e); }}
            onBlur={e => { setFocused(false); props.onBlur?.(e); }}
            className={`w-full bg-transparent px-4 py-3 text-slate-200 placeholder-slate-600 outline-none resize-none ${className}`}
            style={{ caretColor: glowColor }}
          />
        </div>
        {error && (
          <p className="mt-1 text-xs" style={{ color: '#f87171' }}>{error}</p>
        )}
      </div>
    );
  }
);

GlowTextarea.displayName = 'GlowTextarea';
