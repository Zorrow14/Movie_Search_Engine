import { motion, AnimatePresence } from 'framer-motion';

export default function SearchBar({ value, onChange, loading }) {
    return (
        <div className="relative w-full max-w-2xl mx-auto">
            {/* Search Icon */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
            </div>

            <input
                id="search-input"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search movies, series, episodes…"
                autoComplete="off"
                className="w-full pl-11 pr-12 py-4 rounded-2xl text-slate-100 text-base font-medium placeholder-slate-500
                   outline-none transition-all duration-300 glass-card
                   focus:ring-2 focus:ring-[#22d3ee55] focus:border-[#22d3ee44]"
                style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            />

            {/* Right side: loading spinner or clear button */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="spinner"
                            initial={{ opacity: 0, rotate: 0 }}
                            animate={{ opacity: 1, rotate: 360 }}
                            exit={{ opacity: 0 }}
                            transition={{ rotate: { repeat: Infinity, duration: 0.8, ease: 'linear' }, opacity: { duration: 0.15 } }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5">
                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                            </svg>
                        </motion.div>
                    ) : value ? (
                        <motion.button
                            key="clear"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => onChange('')}
                            className="text-slate-500 hover:text-slate-300 transition-colors duration-150"
                            id="search-clear"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="m15 9-6 6M9 9l6 6" />
                            </svg>
                        </motion.button>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
}
