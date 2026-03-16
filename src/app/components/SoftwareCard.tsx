import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Star, Users, ArrowRight } from 'lucide-react';
import { Software } from '../store/mockData';
import { TiltCard } from './TiltCard';

interface SoftwareCardProps {
  software: Software;
  index?: number;
}

export function SoftwareCard({ software, index = 0 }: SoftwareCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
    >
      <TiltCard glowColor={`${software.color}44`}>
        <div
          className="glass-card p-5 h-full flex flex-col gap-4 cursor-pointer group"
          onClick={() => {
            if (software.id === '13') {
              navigate('/software/rag');
            } else {
              navigate(`/software/${software.id}`);
            }
          }}
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.04), rgba(${hexToRgb(software.color)}, 0.06))`,
            border: `1px solid rgba(${hexToRgb(software.color)}, 0.2)`,
            transition: 'border-color 0.3s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `rgba(${hexToRgb(software.color)}, 0.5)`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = `rgba(${hexToRgb(software.color)}, 0.2)`;
          }}
        >
          {/* Icon & Category */}
          <div className="flex items-start justify-between">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{
                background: `linear-gradient(135deg, rgba(${hexToRgb(software.color)}, 0.2), rgba(${hexToRgb(software.color)}, 0.1))`,
                border: `1px solid rgba(${hexToRgb(software.color)}, 0.3)`,
                boxShadow: `0 0 15px rgba(${hexToRgb(software.color)}, 0.2)`,
              }}
            >
              {software.icon}
            </div>
            <span
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: `rgba(${hexToRgb(software.color)}, 0.15)`,
                border: `1px solid rgba(${hexToRgb(software.color)}, 0.3)`,
                color: software.color,
              }}
            >
              {software.category}
            </span>
          </div>

          {/* Name & Description */}
          <div>
            <h3
              className="mb-1.5 text-slate-100"
              style={{ fontSize: '1rem', fontWeight: 600 }}
            >
              {software.name}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
              {software.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {software.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#94a3b8',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto pt-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star size={12} className="text-yellow-400" fill="#facc15" />
                <span className="text-xs text-slate-300">{software.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users size={12} className="text-slate-500" />
                <span className="text-xs text-slate-400">{software.users}</span>
              </div>
            </div>
            <motion.div
              className="flex items-center gap-1 text-xs rounded-lg px-3 py-1.5"
              style={{
                background: `rgba(${hexToRgb(software.color)}, 0.15)`,
                border: `1px solid rgba(${hexToRgb(software.color)}, 0.3)`,
                color: software.color,
              }}
              whileHover={{ scale: 1.05, x: 2 }}
            >
              Use <ArrowRight size={12} />
            </motion.div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '168, 85, 247';
}
