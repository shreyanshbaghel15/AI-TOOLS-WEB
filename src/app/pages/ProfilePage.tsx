import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Edit2, Lock, Calendar, MessageSquare, Check, X, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GlowInput } from '../components/GlowInput';
import { GlowButton } from '../components/GlowButton';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { currentUser, updateName, changePassword, getTotalQueries } = useAuth();
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(currentUser?.name || '');
  const [nameLoading, setNameLoading] = useState(false);

  const [changingPass, setChangingPass] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passErrors, setPassErrors] = useState<Record<string, string>>({});

  const handleUpdateName = async () => {
    if (!newName.trim()) return toast.error('Name cannot be empty');
    setNameLoading(true);
    const result = await updateName(newName.trim());
    setNameLoading(false);
    if (result.success) {
      toast.success('Name updated successfully! ✅');
      setEditingName(false);
    } else {
      toast.error(result.error || 'Failed to update name');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!oldPass) errs.oldPass = 'Current password is required';
    if (!newPass) errs.newPass = 'New password is required';
    else if (newPass.length < 6) errs.newPass = 'Password must be at least 6 characters';
    if (newPass !== confirmPass) errs.confirmPass = 'Passwords do not match';
    if (Object.keys(errs).length) { setPassErrors(errs); return; }
    setPassErrors({});
    setPassLoading(true);
    const result = await changePassword(oldPass, newPass);
    setPassLoading(false);
    if (result.success) {
      toast.success('Password changed successfully! 🔒');
      setOldPass(''); setNewPass(''); setConfirmPass('');
      setChangingPass(false);
    } else {
      toast.error(result.error || 'Failed to change password');
    }
  };

  if (!currentUser) return null;

  const memberDays = Math.floor((Date.now() - new Date(currentUser.createdAt).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-orbitron text-3xl text-white mb-1">Profile</h1>
          <p className="text-slate-400">Manage your account information</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-6 mb-6"
          style={{
            background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(59,130,246,0.06))',
            border: '1px solid rgba(168,85,247,0.25)',
          }}
        >
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                boxShadow: '0 0 30px rgba(168,85,247,0.4)',
                color: 'white',
                fontWeight: 700,
              }}
            >
              {currentUser.name.charAt(0).toUpperCase()}
            </motion.div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                {editingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                      className="bg-transparent text-white border-b outline-none text-xl"
                      style={{ borderColor: '#a855f7', maxWidth: '200px' }}
                      autoFocus
                      onKeyDown={e => e.key === 'Enter' && handleUpdateName()}
                    />
                    <button onClick={handleUpdateName} disabled={nameLoading}
                      className="p-1 rounded-lg transition-colors hover:bg-green-500/20">
                      {nameLoading
                        ? <div className="w-4 h-4 rounded-full animate-spin" style={{ border: '2px solid #22c55e', borderTop: '2px solid transparent' }} />
                        : <Check size={16} className="text-green-400" />
                      }
                    </button>
                    <button onClick={() => { setEditingName(false); setNewName(currentUser.name); }}
                      className="p-1 rounded-lg hover:bg-red-500/20 transition-colors">
                      <X size={16} className="text-red-400" />
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-white text-xl" style={{ fontWeight: 600 }}>{currentUser.name}</h2>
                    <button
                      onClick={() => setEditingName(true)}
                      className="p-1 rounded-lg transition-colors"
                      style={{ color: '#a855f7' }}
                    >
                      <Edit2 size={14} />
                    </button>
                  </>
                )}
              </div>
              <p className="text-slate-400 text-sm">@{currentUser.username}</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"
        >
          {[
            { label: 'Total Queries', value: String(getTotalQueries()), icon: MessageSquare, color: '#a855f7' },
            { label: 'Member Since', value: new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), icon: Calendar, color: '#06b6d4' },
            { label: 'Days Active', value: String(Math.max(1, memberDays)), icon: User, color: '#10b981' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl p-4"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <stat.icon size={16} style={{ color: stat.color }} className="mb-2" />
              <div className="text-white text-lg" style={{ fontWeight: 700 }}>{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-6 mb-6"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <h2 className="text-white mb-4 flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 600 }}>
            <User size={18} style={{ color: '#a855f7' }} />
            Account Information
          </h2>
          <div className="space-y-3">
            {[
              { label: 'Full Name', value: currentUser.name },
              { label: 'Username', value: `@${currentUser.username}` },
              { label: 'Member Since', value: new Date(currentUser.createdAt).toLocaleString() },
              { label: 'Account ID', value: currentUser.id.slice(0, 8).toUpperCase() + '...' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <span className="text-slate-500 text-sm">{item.label}</span>
                <span className="text-slate-200 text-sm" style={{ fontWeight: 500 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Change Password */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <button
            onClick={() => setChangingPass(!changingPass)}
            className="w-full flex items-center justify-between p-5 text-left transition-colors"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.25)' }}>
                <Lock size={16} style={{ color: '#a855f7' }} />
              </div>
              <div>
                <div className="text-slate-200 text-sm" style={{ fontWeight: 500 }}>Change Password</div>
                <div className="text-xs text-slate-500">Update your account password</div>
              </div>
            </div>
            <motion.span animate={{ rotate: changingPass ? 180 : 0 }} className="text-slate-400 text-xl">↓</motion.span>
          </button>

          {changingPass && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-5 pt-0"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="pt-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <GlowInput
                    label="Current Password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={oldPass}
                    onChange={e => setOldPass(e.target.value)}
                    error={passErrors.oldPass}
                    icon={<Lock size={14} />}
                  />
                  <GlowInput
                    label="New Password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter new password"
                    value={newPass}
                    onChange={e => setNewPass(e.target.value)}
                    error={passErrors.newPass}
                    icon={<Lock size={14} />}
                  />
                  <GlowInput
                    label="Confirm New Password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Confirm new password"
                    value={confirmPass}
                    onChange={e => setConfirmPass(e.target.value)}
                    error={passErrors.confirmPass}
                    icon={<Lock size={14} />}
                  />
                  <div className="flex items-center justify-between">
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300">
                      {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                      {showPass ? 'Hide' : 'Show'} passwords
                    </button>
                    <div className="flex gap-2">
                      <GlowButton variant="ghost" onClick={() => { setChangingPass(false); setOldPass(''); setNewPass(''); setConfirmPass(''); }}>
                        Cancel
                      </GlowButton>
                      <GlowButton type="submit" disabled={passLoading} className="flex items-center gap-2">
                        {passLoading ? (
                          <div className="w-4 h-4 rounded-full animate-spin" style={{ border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid white' }} />
                        ) : 'Update Password'}
                      </GlowButton>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
