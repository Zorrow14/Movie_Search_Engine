import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import MediaGrid from '../components/MediaGrid';
import DetailModal from '../components/DetailModal';

export default function Favorites() {
    const { favorites, removeFavorite } = useFavorites();
    const [selectedMovie, setSelectedMovie] = useState(null);

    const isEmpty = favorites.length === 0;

    return (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
            {/* Page Header */}
            <div className="mb-8">
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, rgba(232,121,249,0.2), rgba(244,114,182,0.2))', border: '1px solid rgba(232,121,249,0.3)' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#e879f9" stroke="#e879f9" strokeWidth="1.5">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-extrabold text-gradient-fuchsia">My Favorites</h1>
                    </div>
                    <p className="text-slate-500 text-sm ml-12">
                        {isEmpty
                            ? 'Your personal movie collection is empty.'
                            : `${favorites.length} movie${favorites.length !== 1 ? 's' : ''} saved to your collection.`}
                    </p>
                </motion.div>
            </div>

            {/* Empty state */}
            <AnimatePresence>
                {isEmpty && (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4 py-28 text-center"
                    >
                        <div className="w-24 h-24 rounded-3xl flex items-center justify-center mb-2"
                            style={{ background: 'linear-gradient(135deg, rgba(232,121,249,0.08), rgba(244,114,182,0.08))', border: '1px solid rgba(232,121,249,0.15)' }}>
                            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#e879f9" strokeWidth="1.2" opacity="0.6">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-slate-300">No favorites yet</h2>
                        <p className="text-sm text-slate-500 max-w-xs">
                            Start searching for movies and hit the{' '}
                            <span className="text-[#e879f9] font-semibold">♥</span> button to save them here.
                        </p>
                        <Link
                            to="/"
                            id="go-search-btn"
                            className="mt-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                            style={{
                                background: 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(129,140,248,0.15))',
                                border: '1px solid rgba(34,211,238,0.3)',
                                color: '#22d3ee',
                            }}
                        >
                            Browse Movies
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Favorites Grid */}
            {!isEmpty && (
                <div>
                    <MediaGrid movies={favorites} onCardClick={setSelectedMovie} />

                    {/* Clear all button */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-center mt-10"
                    >
                        <button
                            id="clear-all-btn"
                            onClick={() => {
                                if (window.confirm('Remove all favorites?')) {
                                    favorites.forEach((f) => removeFavorite(f.imdbID));
                                }
                            }}
                            className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:text-red-400 transition-all duration-200"
                            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                        >
                            Clear All Favorites
                        </button>
                    </motion.div>
                </div>
            )}

            {/* Detail Modal */}
            <DetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        </div>
    );
}
