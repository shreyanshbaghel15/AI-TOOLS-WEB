import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Grid3X3, List, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';
import { SOFTWARE_LIST, CATEGORIES } from '../store/mockData';
import { SoftwareCard } from '../components/SoftwareCard';

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'rating' | 'users' | 'name'>('rating');

  const filtered = useMemo(() => {
    return SOFTWARE_LIST
      .filter(s => {
        const matchSearch = search === '' ||
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.description.toLowerCase().includes(search.toLowerCase()) ||
          s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
        const matchCategory = category === 'All' || s.category === category;
        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'users') return parseInt(b.users) - parseInt(a.users);
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [search, category, sortBy]);

  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} style={{ color: '#06b6d4' }} />
            <span className="text-sm text-slate-400">Software Library</span>
          </div>
          <h1 className="font-orbitron text-3xl text-white mb-2">Explore Software</h1>
          <p className="text-slate-400">
            Discover {SOFTWARE_LIST.length} powerful tools across {CATEGORIES.length - 1} categories.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-4 mb-6"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div
              className="flex-1 flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <Search size={16} className="text-slate-500" />
              <input
                type="text"
                placeholder="Search software, categories, tags..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-slate-200 placeholder-slate-600 outline-none text-sm"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-slate-500 hover:text-slate-300 text-xs">
                  ✕
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-slate-500" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-lg px-3 py-2 text-sm text-slate-300 outline-none cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <option value="rating">By Rating</option>
                <option value="users">By Users</option>
                <option value="name">By Name</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              {(['grid', 'list'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className="p-2 transition-all"
                  style={{
                    background: viewMode === mode ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.03)',
                    color: viewMode === mode ? '#a855f7' : '#64748b',
                  }}
                >
                  {mode === 'grid' ? <Grid3X3 size={16} /> : <List size={16} />}
                </button>
              ))}
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategory(cat)}
                className="px-3 py-1.5 rounded-full text-xs transition-all duration-200"
                style={{
                  background: category === cat ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.03)',
                  border: category === cat ? '1px solid rgba(168,85,247,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  color: category === cat ? '#a855f7' : '#64748b',
                  boxShadow: category === cat ? '0 0 10px rgba(168,85,247,0.2)' : 'none',
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-400">
            <span style={{ color: '#a855f7' }}>{filtered.length}</span> results
            {search && <span> for "<span className="text-slate-300">{search}</span>"</span>}
            {category !== 'All' && <span> in <span className="text-slate-300">{category}</span></span>}
          </p>
        </div>

        {/* Software Grid/List */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.15)' }}>
                <Search size={32} style={{ color: '#a855f7' }} />
              </div>
              <h3 className="text-slate-300 mb-2">No results found</h3>
              <p className="text-slate-500 text-sm">Try adjusting your search or category filter</p>
              <button
                onClick={() => { setSearch(''); setCategory('All'); }}
                className="mt-4 text-xs text-purple-400 hover:text-purple-300 transition-colors"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${viewMode}-${category}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
                : 'flex flex-col gap-4'
              }
            >
              {filtered.map((software, i) => (
                viewMode === 'grid' ? (
                  <SoftwareCard key={software.id} software={software} index={i} />
                ) : (
                  <motion.div
                    key={software.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="rounded-xl p-4 flex items-center gap-4 cursor-pointer group"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'all 0.2s',
                    }}
                    onClick={() => navigate(`/software/${software.id}`)}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = `${software.color}44`;
                      (e.currentTarget as HTMLDivElement).style.background = `rgba(${hexToRgb(software.color)}, 0.05)`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                      (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: `rgba(${hexToRgb(software.color)}, 0.15)`, border: `1px solid rgba(${hexToRgb(software.color)}, 0.25)` }}>
                      {software.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-slate-100 text-sm truncate" style={{ fontWeight: 600 }}>{software.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: `rgba(${hexToRgb(software.color)}, 0.15)`, color: software.color }}>
                          {software.category}
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs truncate">{software.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xs text-yellow-400">★ {software.rating}</div>
                      <div className="text-xs text-slate-500">{software.users}</div>
                    </div>
                  </motion.div>
                )
              ))}
            </motion.div>
          )}
        </AnimatePresence>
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