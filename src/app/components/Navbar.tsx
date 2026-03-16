import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Compass, User, Settings, LogOut, Menu, X, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/explore', label: 'Explore', icon: Compass },
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Navbar() {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div
        className="max-w-7xl mx-auto rounded-2xl px-4 py-2"
        style={{
          background: 'rgba(5, 5, 16, 0.85)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(168, 85, 247, 0.1)',
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={currentUser ? '/dashboard' : '/'} className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                boxShadow: '0 0 15px rgba(168, 85, 247, 0.5)',
              }}
            >
              <Zap size={16} className="text-white" />
            </div>
            <span
              className="font-orbitron text-sm hidden sm:block"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              SoftForge<span style={{ color: '#06b6d4', WebkitTextFillColor: '#06b6d4' }}> AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {currentUser && (
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
                const active = location.pathname === path;
                return (
                  <Link key={path} to={path}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-300 text-sm"
                      style={{
                        background: active ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
                        color: active ? '#a855f7' : '#94a3b8',
                        border: active ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid transparent',
                        boxShadow: active ? '0 0 10px rgba(168, 85, 247, 0.2)' : 'none',
                      }}
                    >
                      <Icon size={14} />
                      <span>{label}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-2">
            {currentUser ? (
              <>
                {/* User info */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    style={{ background: 'linear-gradient(135deg, #a855f7, #3b82f6)' }}>
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs text-slate-300">{currentUser.name}</span>
                </div>

                {/* Logout */}
                <motion.button
                  whileHover={{ scale: 1.05, color: '#f87171' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-slate-400 transition-colors"
                  style={{ border: '1px solid transparent' }}
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </motion.button>

                {/* Mobile menu toggle */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="md:hidden p-2 rounded-lg text-slate-400"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                  {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl text-sm text-slate-300"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }}
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl text-sm text-white"
                    style={{ background: 'linear-gradient(135deg, #a855f7, #3b82f6)', border: '1px solid rgba(168,85,247,0.5)' }}
                  >
                    Get Started
                  </motion.button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && currentUser && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-3 pb-1 flex flex-col gap-1 border-t mt-3" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
                  const active = location.pathname === path;
                  return (
                    <Link key={path} to={path} onClick={() => setMobileOpen(false)}>
                      <div
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm"
                        style={{
                          background: active ? 'rgba(168, 85, 247, 0.15)' : 'transparent',
                          color: active ? '#a855f7' : '#94a3b8',
                        }}
                      >
                        <Icon size={16} />
                        {label}
                      </div>
                    </Link>
                  );
                })}
                <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400">
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
