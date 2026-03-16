import { ReactNode, useRef } from 'react';
import { motion } from 'motion/react';

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'purple' | 'cyan' | 'red' | 'ghost';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

export function GlowButton({
  children,
  onClick,
  type = 'button',
  variant = 'purple',
  className = '',
  disabled = false,
  fullWidth = false,
}: GlowButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Ripple effect
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      transform: scale(0);
      animation: ripple 0.6s ease-out forwards;
      pointer-events: none;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    onClick?.();
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    purple: {
      background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(59, 130, 246, 0.25))',
      border: '1px solid rgba(168, 85, 247, 0.5)',
      color: '#e2e8f0',
    },
    cyan: {
      background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.25), rgba(59, 130, 246, 0.25))',
      border: '1px solid rgba(6, 182, 212, 0.5)',
      color: '#e2e8f0',
    },
    red: {
      background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(185, 28, 28, 0.25))',
      border: '1px solid rgba(239, 68, 68, 0.5)',
      color: '#e2e8f0',
    },
    ghost: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: '#94a3b8',
    },
  };

  const hoverGlow: Record<string, string> = {
    purple: '0 0 20px rgba(168, 85, 247, 0.4), 0 0 40px rgba(168, 85, 247, 0.2)',
    cyan: '0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2)',
    red: '0 0 20px rgba(239, 68, 68, 0.4), 0 0 40px rgba(239, 68, 68, 0.2)',
    ghost: 'none',
  };

  return (
    <motion.button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`relative overflow-hidden rounded-xl px-5 py-2.5 cursor-pointer ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        ...variantStyles[variant],
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        backdropFilter: 'blur(8px)',
      }}
      whileHover={disabled ? {} : {
        scale: 1.03,
        boxShadow: hoverGlow[variant],
      }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      <style>{`
        @keyframes ripple {
          to { transform: scale(2); opacity: 0; }
        }
      `}</style>
      {children}
    </motion.button>
  );
}
