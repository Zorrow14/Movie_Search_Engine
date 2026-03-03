import { motion } from 'framer-motion';

export default function LoadMoreButton({ onClick, loading, hasMore }) {
    if (!hasMore) return null;

    return (
        <div className="flex justify-center mt-10">
            <motion.button
                id="load-more-btn"
                onClick={onClick}
                disabled={loading}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative flex items-center gap-3 px-8 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                    background: 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(129,140,248,0.15))',
                    border: '1px solid rgba(34,211,238,0.3)',
                    color: '#22d3ee',
                }}
            >
                {loading ? (
                    <>
                        <motion.svg
                            width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5"
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        >
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </motion.svg>
                        Loading…
                    </>
                ) : (
                    <>
                        Load More
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 5v14M5 12l7 7 7-7" />
                        </svg>
                    </>
                )}
            </motion.button>
        </div>
    );
}
