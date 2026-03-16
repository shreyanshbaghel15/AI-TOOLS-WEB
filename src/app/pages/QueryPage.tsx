import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ChevronDown, ChevronUp, MessageSquare, Sparkles, Trash2, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GlowTextarea } from '../components/GlowInput';
import { GlowButton } from '../components/GlowButton';
import { toast } from 'sonner';

export default function QueryPage() {
  const { addQuery, getQueries } = useAuth();
  const [queryText, setQueryText] = useState('');
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(true);
  const [queries, setQueries] = useState(() => getQueries());
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText.trim()) { setError('Please describe the software you need'); return; }
    if (queryText.trim().length < 10) { setError('Please provide more detail (at least 10 characters)'); return; }
    setError('');
    setLoading(true);
    // Simulate AI processing
    await new Promise(r => setTimeout(r, 1500));
    addQuery(queryText.trim());
    setQueries(getQueries());
    setQueryText('');
    setLoading(false);
    toast.success('Query submitted! Our AI is analyzing your request 🤖');
  };

  const placeholders = [
    'Describe the software you want to discover...',
    'e.g. "I need a tool to automate social media posts with AI captions"',
    'e.g. "Looking for a real-time collaboration whiteboard for remote teams"',
    'e.g. "Need an AI that converts my meeting recordings to action items"',
  ];

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-sm"
            style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.3)', color: '#a855f7' }}
          >
            <Sparkles size={14} />
            AI-Powered Discovery
          </div>
          <h1 className="font-orbitron text-3xl text-white mb-2">Discover New Software</h1>
          <p className="text-slate-400">Describe what you need. Our AI will find the perfect software for you.</p>
        </motion.div>

        {/* Query Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-6 mb-8"
          style={{
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(168,85,247,0.2)',
            boxShadow: '0 0 40px rgba(168,85,247,0.08)',
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <GlowTextarea
              placeholder={placeholders[0]}
              value={queryText}
              onChange={e => setQueryText(e.target.value)}
              rows={6}
              error={error}
              glowColor="#a855f7"
              className="text-sm"
            />

            {/* Char count */}
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {['I need a tool for...', 'Help me find...', 'Looking for...'].map(prefix => (
                  <button
                    key={prefix}
                    type="button"
                    onClick={() => setQueryText(prev => prev ? prev : prefix)}
                    className="text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                    style={{
                      background: 'rgba(168,85,247,0.1)',
                      border: '1px solid rgba(168,85,247,0.2)',
                      color: '#c084fc',
                    }}
                  >
                    {prefix}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-600 flex-shrink-0">{queryText.length} chars</span>
            </div>

            <GlowButton
              type="submit"
              fullWidth
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full animate-spin"
                    style={{ border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid white' }} />
                  <span>AI is processing your query...</span>
                </div>
              ) : (
                <>
                  <Send size={16} />
                  <span>Submit Query</span>
                  <Sparkles size={14} />
                </>
              )}
            </GlowButton>
          </form>

          {/* AI Response simulation after submission */}
          {loading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 rounded-xl p-4"
              style={{
                background: 'rgba(168,85,247,0.05)',
                border: '1px solid rgba(168,85,247,0.2)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ background: '#a855f7' }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    />
                  ))}
                </div>
                <span className="text-xs text-purple-300">Analyzing your query with AI...</span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Query History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full flex items-center justify-between p-4 rounded-xl mb-3 transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className="flex items-center gap-2">
              <Clock size={16} style={{ color: '#a855f7' }} />
              <span className="text-slate-300 text-sm">
                Query History ({queries.length})
              </span>
            </div>
            {showHistory ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </button>

          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {queries.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16 rounded-2xl"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)' }}>
                      <MessageSquare size={28} style={{ color: '#a855f7' }} />
                    </div>
                    <p className="text-slate-400 mb-1">No queries yet</p>
                    <p className="text-slate-600 text-sm">Submit your first query above to get started</p>
                  </motion.div>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence>
                      {queries.map((q, i) => (
                        <motion.div
                          key={q.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: i * 0.05 }}
                          className="rounded-xl p-4 group"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            transition: 'border-color 0.2s',
                          }}
                          onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(168,85,247,0.3)'}
                          onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)'}
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.2)' }}>
                              <MessageSquare size={14} style={{ color: '#a855f7' }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-slate-200 text-sm leading-relaxed">{q.text}</p>
                              <div className="flex items-center gap-3 mt-2">
                                <span className="text-xs text-slate-600 flex items-center gap-1">
                                  <Clock size={10} />
                                  {new Date(q.createdAt).toLocaleString()}
                                </span>
                                <span className="text-xs px-2 py-0.5 rounded-full"
                                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#10b981' }}>
                                  Processed
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
