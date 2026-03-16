import { Outlet, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { AnimatedBackground } from './components/AnimatedBackground';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'sonner';

const PUBLIC_ROUTES = ['/', '/login', '/signup'];

export default function Root() {
  const location = useLocation();
  const { currentUser } = useAuth();
  const isPublic = PUBLIC_ROUTES.includes(location.pathname);
  const showNav = currentUser || !isPublic;

  return (
    <div className="min-h-screen" style={{ background: '#050510', color: '#e2e8f0' }}>
      {/* Global particle background for authenticated pages */}
      {currentUser && (
        <>
          <AnimatedBackground />
          <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none z-0" />
        </>
      )}

      {showNav && <Navbar />}

      <div className={`relative z-10 ${showNav ? 'pt-20' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15, 5, 30, 0.95)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            color: '#e2e8f0',
            backdropFilter: 'blur(20px)',
          },
        }}
      />
    </div>
  );
}
