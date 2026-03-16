import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home, Zap } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.1) 0%, transparent 70%)',
      }} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="font-orbitron text-9xl mb-4"
          style={{
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </motion.div>
        <h1 className="font-orbitron text-2xl text-white mb-3">Page Not Found</h1>
        <p className="text-slate-400 mb-8 max-w-sm">
          The page you're looking for has drifted into deep space. Let's get you back on track.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm"
              style={{ background: 'linear-gradient(135deg, #a855f7, #3b82f6)' }}
            >
              <Home size={16} />
              Go Home
            </motion.button>
          </Link>
          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-slate-300 text-sm"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Zap size={16} />
              Dashboard
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
