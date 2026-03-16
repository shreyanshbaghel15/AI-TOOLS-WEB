import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Compass, MessageSquarePlus, Sparkles, ArrowRight, TrendingUp, Clock, Zap, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { TiltCard } from '../components/TiltCard';
import { SOFTWARE_LIST, Software } from '../store/mockData';
import { SoftwareCard } from '../components/SoftwareCard';

export default function DashboardPage() {
  const { currentUser, getTotalQueries, getQueries } = useAuth();
  const navigate = useNavigate();
  const totalQueries = getTotalQueries();
  const recentQueries = getQueries().slice(0, 3);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  const ragTool = SOFTWARE_LIST.find(s => s.id === '13');
  const featuredSoftware = [
    ...SOFTWARE_LIST.slice(0, 2),
    ragTool
  ].filter((s): s is Software => s !== undefined);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Sparkles size={14} style={{ color: '#a855f7' }} />
            <span>{greeting}</span>
          </div>
          <h1 className="font-orbitron text-3xl md:text-4xl">
            <span className="text-white">Welcome back, </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {currentUser?.name}
            </span>
            <span className="ml-2">👋</span>
          </h1>
          <p className="text-slate-400 mt-2">What are you building today?</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Your Queries', value: String(totalQueries), icon: MessageSquarePlus, color: '#a855f7' },
            { label: 'Software Tools', value: String(SOFTWARE_LIST.length), icon: Compass, color: '#3b82f6' },
            { label: 'Member Since', value: currentUser ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A', icon: Clock, color: '#06b6d4' },
            { label: 'Platform Status', value: 'Active', icon: Zap, color: '#10b981' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="rounded-2xl p-4"
              style={{
                background: `linear-gradient(135deg, rgba(${hexToRgb(stat.color)}, 0.1), rgba(255,255,255,0.02))`,
                border: `1px solid rgba(${hexToRgb(stat.color)}, 0.2)`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon size={16} style={{ color: stat.color }} />
                <span className="text-xs text-slate-400">{stat.label}</span>
              </div>
              <div className="font-orbitron text-xl text-white">{stat.value}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Discover Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <TiltCard glowColor="rgba(168, 85, 247, 0.4)">
              <div
                className="relative overflow-hidden rounded-2xl p-8 cursor-pointer group"
                onClick={() => navigate('/query')}
                style={{
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(59,130,246,0.1))',
                  border: '1px solid rgba(168,85,247,0.3)',
                  minHeight: '220px',
                }}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 blur-3xl"
                  style={{ background: '#a855f7', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10 blur-3xl"
                  style={{ background: '#3b82f6', transform: 'translate(-30%, 30%)' }} />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'linear-gradient(135deg, #a855f7, #3b82f6)', boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}>
                    <MessageSquarePlus size={22} className="text-white" />
                  </div>
                  <h2 className="text-white mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    Discover New Software
                  </h2>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    Submit a query describing the software you need. Our AI will find the perfect match for your requirements.
                  </p>
                  <motion.div
                    className="inline-flex items-center gap-2 text-sm"
                    style={{ color: '#a855f7' }}
                    whileHover={{ x: 5 }}
                  >
                    Start Query <ArrowRight size={16} />
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Explore Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <TiltCard glowColor="rgba(6, 182, 212, 0.4)">
              <div
                className="relative overflow-hidden rounded-2xl p-8 cursor-pointer group"
                onClick={() => navigate('/explore')}
                style={{
                  background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(59,130,246,0.1))',
                  border: '1px solid rgba(6,182,212,0.3)',
                  minHeight: '220px',
                }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 blur-3xl"
                  style={{ background: '#06b6d4', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10 blur-3xl"
                  style={{ background: '#3b82f6', transform: 'translate(-30%, 30%)' }} />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', boxShadow: '0 0 20px rgba(6,182,212,0.4)' }}>
                    <Compass size={22} className="text-white" />
                  </div>
                  <h2 className="text-white mb-2" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    Explore Available Software
                  </h2>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    Browse our curated collection of {SOFTWARE_LIST.length} software tools across multiple categories.
                  </p>
                  <motion.div
                    className="inline-flex items-center gap-2 text-sm"
                    style={{ color: '#06b6d4' }}
                    whileHover={{ x: 5 }}
                  >
                    Browse Tools <ArrowRight size={16} />
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Recent Queries */}
        {recentQueries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-10"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white flex items-center gap-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                <Clock size={18} style={{ color: '#a855f7' }} />
                Recent Queries
              </h2>
              <button onClick={() => navigate('/query')} className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
                View all →
              </button>
            </div>
            <div className="space-y-3">
              {recentQueries.map((q, i) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(168,85,247,0.2)', border: '1px solid rgba(168,85,247,0.3)' }}>
                    <MessageSquarePlus size={12} style={{ color: '#a855f7' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-300 text-sm truncate">{q.text}</p>
                    <p className="text-slate-600 text-xs mt-0.5">{new Date(q.createdAt).toLocaleDateString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Featured Software */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white flex items-center gap-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
              <Star size={18} style={{ color: '#a855f7' }} />
              Featured Software
            </h2>
            <button onClick={() => navigate('/explore')} className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredSoftware.map((s, i) => (
              <SoftwareCard key={s.id} software={s} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Trending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 rounded-2xl p-6"
          style={{
            background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(6,182,212,0.06))',
            border: '1px solid rgba(168,85,247,0.15)',
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} style={{ color: '#a855f7' }} />
            <h3 className="text-white" style={{ fontSize: '1rem', fontWeight: 600 }}>Trending This Week</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['AI Code Assistant', 'Data Analytics', 'Password Manager', 'Chatbot Builder', 'Image Generation', 'API Testing'].map(tag => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs cursor-pointer transition-all duration-200 hover:scale-105"
                style={{
                  background: 'rgba(168,85,247,0.1)',
                  border: '1px solid rgba(168,85,247,0.25)',
                  color: '#c084fc',
                }}
                onClick={() => navigate('/explore')}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '168, 85, 247';
}
