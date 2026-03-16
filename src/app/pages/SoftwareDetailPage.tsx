import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Users, Check, Zap, ExternalLink, Share2, Bookmark } from 'lucide-react';
import { getSoftwareById, SOFTWARE_LIST } from '../store/mockData';
import { GlowButton } from '../components/GlowButton';
import { SoftwareCard } from '../components/SoftwareCard';
import { toast } from 'sonner';

export default function SoftwareDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const software = id ? getSoftwareById(id) : null;

  if (!software) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="font-orbitron text-2xl text-white mb-2">Software Not Found</h1>
          <p className="text-slate-400 mb-6">This software doesn't exist in our catalog.</p>
          <GlowButton onClick={() => navigate('/explore')}>
            ← Back to Explore
          </GlowButton>
        </div>
      </div>
    );
  }

  const hexToRgb = (hex: string) => {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '168, 85, 247';
  };

  const related = SOFTWARE_LIST
    .filter(s => s.id !== software.id && (s.category === software.category || s.tags.some(t => software.tags.includes(t))))
    .slice(0, 3);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/explore')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-6"
        >
          <ArrowLeft size={16} />
          Back to Explore
        </motion.button>

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl p-8 mb-8"
          style={{
            background: `linear-gradient(135deg, rgba(${hexToRgb(software.color)}, 0.15), rgba(255,255,255,0.03))`,
            border: `1px solid rgba(${hexToRgb(software.color)}, 0.3)`,
            boxShadow: `0 0 60px rgba(${hexToRgb(software.color)}, 0.12)`,
          }}
        >
          {/* Decorative orb */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{ background: software.color, transform: 'translate(30%, -30%)' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row gap-6">
            {/* Icon */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, rgba(${hexToRgb(software.color)}, 0.3), rgba(${hexToRgb(software.color)}, 0.1))`,
                border: `2px solid rgba(${hexToRgb(software.color)}, 0.4)`,
                boxShadow: `0 0 30px rgba(${hexToRgb(software.color)}, 0.3)`,
              }}
            >
              {software.icon}
            </motion.div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start gap-3 mb-3">
                <h1 className="font-orbitron text-2xl md:text-3xl text-white">{software.name}</h1>
                <span
                  className="px-3 py-1 rounded-full text-xs mt-1"
                  style={{
                    background: `rgba(${hexToRgb(software.color)}, 0.15)`,
                    border: `1px solid rgba(${hexToRgb(software.color)}, 0.3)`,
                    color: software.color,
                  }}
                >
                  {software.category}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star size={14} className="text-yellow-400" fill="#facc15" />
                  <span className="text-slate-200">{software.rating}</span>
                  <span className="text-slate-500">/5.0</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Users size={14} />
                  <span>{software.users} users</span>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">{software.longDescription}</p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <GlowButton
                  variant="cyan"
                  className="flex items-center gap-2"
                  onClick={() => toast.success(`Launching ${software.name}... 🚀`)}
                >
                  <Zap size={16} />
                  Use Software
                  <ExternalLink size={14} />
                </GlowButton>
                <GlowButton
                  variant="ghost"
                  className="flex items-center gap-2"
                  onClick={() => toast.success('Bookmarked!')}
                >
                  <Bookmark size={16} />
                  Save
                </GlowButton>
                <GlowButton
                  variant="ghost"
                  className="flex items-center gap-2"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success('Link copied!');
                  }}
                >
                  <Share2 size={16} />
                  Share
                </GlowButton>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 rounded-2xl p-6"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <h2 className="text-white mb-5 flex items-center gap-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
              <Zap size={18} style={{ color: software.color }} />
              Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {software.features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="flex items-center gap-3 rounded-xl p-3"
                  style={{
                    background: `rgba(${hexToRgb(software.color)}, 0.06)`,
                    border: `1px solid rgba(${hexToRgb(software.color)}, 0.15)`,
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `rgba(${hexToRgb(software.color)}, 0.2)` }}
                  >
                    <Check size={12} style={{ color: software.color }} />
                  </div>
                  <span className="text-slate-300 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tags & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="text-slate-300 text-sm mb-3" style={{ fontWeight: 600 }}>Tags</h3>
              <div className="flex flex-wrap gap-2">
                {software.tags.map(tag => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs"
                    style={{
                      background: 'rgba(168,85,247,0.1)',
                      border: '1px solid rgba(168,85,247,0.2)',
                      color: '#c084fc',
                    }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="text-slate-300 text-sm mb-4" style={{ fontWeight: 600 }}>Stats</h3>
              <div className="space-y-3">
                {[
                  { label: 'Rating', value: `${software.rating}/5.0`, color: '#facc15' },
                  { label: 'Active Users', value: software.users, color: software.color },
                  { label: 'Category', value: software.category, color: '#94a3b8' },
                ].map(stat => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">{stat.label}</span>
                    <span className="text-xs" style={{ color: stat.color, fontWeight: 600 }}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating Breakdown */}
            <div className="rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 className="text-slate-300 text-sm mb-4" style={{ fontWeight: 600 }}>Rating</h3>
              <div className="flex items-center gap-2 mb-3">
                <Star size={28} className="text-yellow-400" fill="#facc15" />
                <div>
                  <div className="font-orbitron text-2xl text-white">{software.rating}</div>
                  <div className="text-xs text-slate-500">out of 5.0</div>
                </div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star
                    key={i}
                    size={14}
                    fill={i <= Math.round(software.rating) ? '#facc15' : 'transparent'}
                    className={i <= Math.round(software.rating) ? 'text-yellow-400' : 'text-slate-600'}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Software */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10"
          >
            <h2 className="text-white mb-5" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Related Software</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((s, i) => (
                <SoftwareCard key={s.id} software={s} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
