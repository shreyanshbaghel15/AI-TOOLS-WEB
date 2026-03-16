import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Volume2, VolumeX, LogOut, Trash2, Lock, Shield, Eye, EyeOff, Moon, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { GlowInput } from '../components/GlowInput';
import { GlowButton } from '../components/GlowButton';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { logout, deleteAccount, changePassword } = useAuth();
  const { theme, toggleTheme, soundEnabled, toggleSound } = useTheme();
  const navigate = useNavigate();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [changingPass, setChangingPass] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passErrors, setPassErrors] = useState<Record<string, string>>({});

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) { toast.error('Please enter your password'); return; }
    setDeleteLoading(true);
    const result = await deleteAccount(deletePassword);
    setDeleteLoading(false);
    if (result.success) {
      toast.success('Account deleted. Goodbye! 👋');
      navigate('/');
    } else {
      toast.error(result.error || 'Failed to delete account');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!oldPass) errs.oldPass = 'Current password is required';
    if (!newPass) errs.newPass = 'New password required';
    else if (newPass.length < 6) errs.newPass = 'Min 6 characters';
    if (newPass !== confirmPass) errs.confirmPass = 'Passwords do not match';
    if (Object.keys(errs).length) { setPassErrors(errs); return; }
    setPassErrors({});
    setPassLoading(true);
    const result = await changePassword(oldPass, newPass);
    setPassLoading(false);
    if (result.success) {
      toast.success('Password updated! 🔒');
      setOldPass(''); setNewPass(''); setConfirmPass('');
      setChangingPass(false);
    } else {
      toast.error(result.error || 'Failed to update password');
    }
  };

  const SettingRow = ({ icon: Icon, title, desc, action, color = '#a855f7' }: {
    icon: React.ElementType; title: string; desc: string; action: React.ReactNode; color?: string;
  }) => (
    <div className="flex items-center justify-between py-4"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `rgba(${hexToRgb(color)}, 0.12)`, border: `1px solid rgba(${hexToRgb(color)}, 0.2)` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <div>
          <div className="text-slate-200 text-sm" style={{ fontWeight: 500 }}>{title}</div>
          <div className="text-xs text-slate-500">{desc}</div>
        </div>
      </div>
      <div className="flex-shrink-0">{action}</div>
    </div>
  );

  const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className="w-12 h-6 rounded-full transition-all duration-300 relative"
      style={{ background: enabled ? '#a855f7' : 'rgba(255,255,255,0.1)' }}
    >
      <motion.div
        animate={{ x: enabled ? 24 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-5 h-5 bg-white rounded-full absolute top-0.5"
        style={{ boxShadow: enabled ? '0 0 8px rgba(168,85,247,0.6)' : 'none' }}
      />
    </button>
  );

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-orbitron text-3xl text-white mb-1">Settings</h1>
          <p className="text-slate-400">Customize your SoftForge AI experience</p>
        </motion.div>

        {/* Appearance Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-2xl p-5 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 className="text-slate-300 text-xs mb-3 uppercase tracking-widest">Appearance</h2>
          <SettingRow
            icon={theme === 'dark' ? Moon : Zap}
            title="Theme"
            desc={theme === 'dark' ? 'Dark Mode — Classic dark interface' : 'Neon Mode — Vibrant neon accents'}
            color={theme === 'neon' ? '#06b6d4' : '#a855f7'}
            action={
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">{theme === 'dark' ? 'Dark' : 'Neon'}</span>
                <Toggle enabled={theme === 'neon'} onToggle={() => { toggleTheme(); toast.success(`${theme === 'dark' ? 'Neon' : 'Dark'} mode activated ✨`); }} />
              </div>
            }
          />
        </motion.div>

        {/* Audio Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="rounded-2xl p-5 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 className="text-slate-300 text-xs mb-3 uppercase tracking-widest">Audio</h2>
          <SettingRow
            icon={soundEnabled ? Volume2 : VolumeX}
            title="Sound Feedback"
            desc="Play subtle sounds on interactions"
            color="#06b6d4"
            action={
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">{soundEnabled ? 'On' : 'Off'}</span>
                <Toggle enabled={soundEnabled} onToggle={() => { toggleSound(); toast.success(`Sound ${soundEnabled ? 'disabled' : 'enabled'}`); }} />
              </div>
            }
          />
        </motion.div>

        {/* Security Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 className="text-slate-300 text-xs mb-3 uppercase tracking-widest">Security</h2>
          <SettingRow
            icon={Lock}
            title="Change Password"
            desc="Update your account password"
            color="#a855f7"
            action={
              <GlowButton variant="ghost" className="text-xs px-3 py-1.5"
                onClick={() => setChangingPass(!changingPass)}>
                {changingPass ? 'Cancel' : 'Change'}
              </GlowButton>
            }
          />
          <AnimatePresence>
            {changingPass && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <form onSubmit={handleChangePassword} className="pt-4 space-y-3">
                  <GlowInput label="Current Password" type={showPass ? 'text' : 'password'}
                    placeholder="Current password" value={oldPass} onChange={e => setOldPass(e.target.value)}
                    error={passErrors.oldPass} icon={<Lock size={14} />} />
                  <GlowInput label="New Password" type={showPass ? 'text' : 'password'}
                    placeholder="New password (min 6 chars)" value={newPass} onChange={e => setNewPass(e.target.value)}
                    error={passErrors.newPass} icon={<Lock size={14} />} />
                  <GlowInput label="Confirm New Password" type={showPass ? 'text' : 'password'}
                    placeholder="Confirm new password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)}
                    error={passErrors.confirmPass} icon={<Lock size={14} />} />
                  <div className="flex items-center justify-between">
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300">
                      {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                      {showPass ? 'Hide' : 'Show'}
                    </button>
                    <GlowButton type="submit" disabled={passLoading} className="flex items-center gap-2 text-sm">
                      {passLoading ? <div className="w-4 h-4 rounded-full animate-spin"
                        style={{ border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid white' }} />
                        : 'Update Password'}
                    </GlowButton>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Account Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="rounded-2xl p-5 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 className="text-slate-300 text-xs mb-3 uppercase tracking-widest">Account</h2>
          <SettingRow
            icon={LogOut}
            title="Sign Out"
            desc="Log out from your account on this device"
            color="#f59e0b"
            action={
              <GlowButton variant="ghost" className="text-xs px-3 py-1.5" onClick={handleLogout}>
                Logout
              </GlowButton>
            }
          />
          <SettingRow
            icon={Trash2}
            title="Delete Account"
            desc="Permanently delete your account and all data"
            color="#ef4444"
            action={
              <GlowButton variant="red" className="text-xs px-3 py-1.5"
                onClick={() => setShowDeleteModal(true)}>
                Delete
              </GlowButton>
            }
          />
        </motion.div>

        {/* Platform Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl p-5"
          style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Shield size={16} style={{ color: '#a855f7' }} />
            <span className="text-slate-300 text-sm" style={{ fontWeight: 500 }}>Platform Info</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
            <span>Version: <span className="text-slate-400">2.0.1</span></span>
            <span>Build: <span className="text-slate-400">2026.03</span></span>
            <span>Engine: <span className="text-slate-400">SoftForge AI v2</span></span>
            <span>Status: <span className="text-green-400">● Operational</span></span>
          </div>
        </motion.div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
            onClick={e => e.target === e.currentTarget && setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="rounded-2xl p-6 max-w-sm w-full"
              style={{
                background: 'rgba(15, 5, 30, 0.98)',
                border: '1px solid rgba(239,68,68,0.3)',
                boxShadow: '0 0 60px rgba(239,68,68,0.15)',
              }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}>
                <Trash2 size={24} style={{ color: '#ef4444' }} />
              </div>
              <h3 className="font-orbitron text-lg text-white text-center mb-1">Delete Account</h3>
              <p className="text-slate-400 text-sm text-center mb-5">
                This action is permanent and cannot be undone. All your data, queries, and account will be removed forever.
              </p>
              <GlowInput
                label="Enter your password to confirm"
                type="password"
                placeholder="Your password"
                value={deletePassword}
                onChange={e => setDeletePassword(e.target.value)}
                icon={<Lock size={14} />}
                glowColor="#ef4444"
              />
              <div className="flex gap-3 mt-5">
                <GlowButton variant="ghost" fullWidth onClick={() => { setShowDeleteModal(false); setDeletePassword(''); }}>
                  Cancel
                </GlowButton>
                <GlowButton variant="red" fullWidth disabled={deleteLoading} onClick={handleDeleteAccount}
                  className="flex items-center justify-center gap-2">
                  {deleteLoading ? (
                    <div className="w-4 h-4 rounded-full animate-spin"
                      style={{ border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid white' }} />
                  ) : (
                    <>
                      <Trash2 size={14} />
                      Delete Forever
                    </>
                  )}
                </GlowButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '168, 85, 247';
}
