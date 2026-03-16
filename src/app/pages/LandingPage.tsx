import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Zap, Brain, Shield, ArrowRight, Sparkles, Code2, BarChart3, Lock } from 'lucide-react';
import { AnimatedBackground } from '../components/AnimatedBackground';

const FEATURES = [
  { icon: Brain, title: 'AI-Powered Discovery', desc: 'Describe what you need and our AI matches you with the perfect software tools.', color: '#a855f7' },
  { icon: Code2, title: 'Developer Arsenal', desc: 'Access cutting-edge development tools, APIs, and frameworks in one place.', color: '#3b82f6' },
  { icon: BarChart3, title: 'Smart Analytics', desc: 'Track your software usage patterns and optimize your digital workflow.', color: '#06b6d4' },
  { icon: Shield, title: 'Secure Platform', desc: 'Enterprise-grade security with end-to-end encryption for all your data.', color: '#10b981' },
];

const TYPED_WORDS = ['Build.', 'Discover.', 'Create.', 'Innovate.'];

export default function LandingPage() {
  const [typedIndex, setTypedIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const word = TYPED_WORDS[typedIndex];
    if (typing) {
      if (charIndex < word.length) {
        const timer = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        }, 80);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setTyping(false), 1500);
        return () => clearTimeout(timer);
      }
    } else {
      if (charIndex > 0) {
        const timer = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        }, 50);
        return () => clearTimeout(timer);
      } else {
        setTypedIndex(i => (i + 1) % TYPED_WORDS.length);
        setTyping(true);
      }
    }
  }, [typing, charIndex, typedIndex]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10">
        {/* Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm"
              style={{
                background: 'rgba(168, 85, 247, 0.1)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                color: '#a855f7',
              }}
            >
              <Sparkles size={14} />
              <span>Intelligent Software Discovery Platform</span>
            </motion.div>

            {/* Main Heading */}
            <h1
              className="font-orbitron mb-4"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1.1 }}
            >
              <span className="text-white">The Future of</span>
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #3b82f6, #06b6d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Software Discovery
              </span>
            </h1>

            {/* Typed effect */}
            <div
              className="font-orbitron text-2xl md:text-4xl mb-6"
              style={{ color: '#06b6d4', minHeight: '3rem' }}
            >
              {displayed}
              <span className="animate-pulse" style={{ color: '#a855f7' }}>|</span>
            </div>

            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              SoftForge AI uses advanced machine learning to understand your software needs and connect you
              with the perfect tools. Describe what you want — we'll find it.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-4 rounded-xl text-white"
                  style={{
                    background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                    border: '1px solid rgba(168, 85, 247, 0.5)',
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  <Zap size={18} />
                  Get Started Free
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/explore">
                <motion.button
                  whileHover={{ scale: 1.05, borderColor: 'rgba(168,85,247,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-4 rounded-xl text-slate-300"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    fontSize: '1rem',
                  }}
                >
                  <Sparkles size={18} />
                  Explore Software
                </motion.button>
              </Link>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-8 mt-16"
            >
              {[
                { value: '12+', label: 'Software Tools' },
                { value: '500K+', label: 'Active Users' },
                { value: '99.9%', label: 'Uptime' },
                { value: '4.8★', label: 'Avg Rating' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div
                    className="font-orbitron text-2xl"
                    style={{
                      background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
              style={{ borderColor: 'rgba(168,85,247,0.4)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            </div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2
                className="font-orbitron text-3xl md:text-4xl mb-4"
                style={{
                  background: 'linear-gradient(135deg, #fff, #94a3b8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Why SoftForge AI?
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto">
                A next-generation platform built for developers, teams, and innovators who demand the best tools.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass-card p-6 rounded-2xl cursor-default"
                  style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))`,
                    border: `1px solid rgba(255,255,255,0.08)`,
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}44`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${f.color}22`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${f.color}33, ${f.color}11)`,
                      border: `1px solid ${f.color}44`,
                    }}
                  >
                    <f.icon size={22} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-slate-100 mb-2" style={{ fontSize: '0.95rem', fontWeight: 600 }}>{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center rounded-3xl p-12"
            style={{
              background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(59,130,246,0.1))',
              border: '1px solid rgba(168,85,247,0.3)',
              boxShadow: '0 0 60px rgba(168,85,247,0.1)',
            }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #a855f7, #3b82f6)', boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}>
              <Lock size={28} className="text-white" />
            </div>
            <h2 className="font-orbitron text-3xl text-white mb-4">Ready to Forge?</h2>
            <p className="text-slate-400 mb-8">
              Join thousands of developers and teams already using SoftForge AI to discover, build, and deploy faster.
            </p>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(168, 85, 247, 0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-10 py-4 rounded-xl text-white mx-auto"
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                <Zap size={18} />
                Create Free Account
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap size={14} style={{ color: '#a855f7' }} />
            <span className="font-orbitron text-xs" style={{ color: '#a855f7' }}>SoftForge AI</span>
          </div>
          <p className="text-xs text-slate-600">© 2026 SoftForge AI. Intelligent Software Discovery Platform.</p>
        </footer>
      </div>
    </div>
  );
}
