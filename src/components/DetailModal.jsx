import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';

const FALLBACK_IMAGE = 'https://placehold.co/300x445/0f172a/475569?text=No+Poster';

function InfoRow({ label, value }) {
    if (!value || value === 'N/A') return null;
    return (
        <div className="flex flex-col sm:flex-row sm:gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 sm:w-24 shrink-0 mt-0.5">{label}</span>
            <span className="text-sm text-slate-300">{value}</span>
        </div>
    );
}

export default function DetailModal({ movie, onClose }) {
    const { fetchById, loading } = useFetch();
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const [details, setDetails] = useState(null);
    const [imgError, setImgError] = useState(false);

    const favorited = details ? isFavorite(details.imdbID) : false;

    useEffect(() => {
        if (!movie) return;
        setDetails(null);
        setImgError(false);
        fetchById(movie.imdbID).then((d) => { if (d) setDetails(d); });
    }, [movie, fetchById]);

    // Close on Escape key
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    const toggleFav = useCallback(() => {
        if (!details) return;
        const item = {
            imdbID: details.imdbID,
            Title: details.Title,
            Year: details.Year,
            Poster: details.Poster,
            Type: details.Type,
        };
        favorited ? removeFavorite(details.imdbID) : addFavorite(item);
    }, [details, favorited, addFavorite, removeFavorite]);

    const posterSrc = details && details.Poster && details.Poster !== 'N/A' && !imgError
        ? details.Poster
        : FALLBACK_IMAGE;

    return (
        <AnimatePresence>
            {movie && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(8px)' }}
                    >
                        {/* Modal panel — stop propagation to prevent closing on panel click */}
                        <motion.div
                            key="modal"
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl"
                            id="detail-modal"
                            style={{
                                background: 'rgba(15,23,42,0.97)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                boxShadow: '0 25px 80px rgba(0,0,0,0.7)',
                            }}
                        >
                            {/* Close button */}
                            <button
                                id="modal-close"
                                onClick={onClose}
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 hover:bg-white/10"
                                style={{ background: 'rgba(2,6,23,0.7)', border: '1px solid rgba(255,255,255,0.08)' }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            </button>

                            {loading && !details ? (
                                <div className="flex items-center justify-center h-64">
                                    <motion.svg
                                        width="32" height="32" viewBox="0 0 24 24" fill="none"
                                        stroke="#22d3ee" strokeWidth="2"
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                                    >
                                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                                    </motion.svg>
                                </div>
                            ) : details ? (
                                <div className="flex flex-col sm:flex-row gap-0">
                                    {/* Poster column */}
                                    <div className="sm:w-56 shrink-0">
                                        <img
                                            src={posterSrc}
                                            alt={details.Title}
                                            loading="lazy"
                                            onError={() => setImgError(true)}
                                            className="w-full sm:h-full object-cover rounded-t-3xl sm:rounded-l-3xl sm:rounded-tr-none"
                                            style={{ maxHeight: '420px' }}
                                        />
                                    </div>

                                    {/* Info column */}
                                    <div className="flex-1 p-6 flex flex-col gap-4">
                                        {/* Title & meta */}
                                        <div>
                                            <div className="flex items-center gap-2 flex-wrap mb-2">
                                                {details.Type && (
                                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                                                        style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.3)', color: '#22d3ee' }}>
                                                        {details.Type}
                                                    </span>
                                                )}
                                                {details.Year && (
                                                    <span className="text-xs text-slate-400">{details.Year}</span>
                                                )}
                                                {details.Runtime && details.Runtime !== 'N/A' && (
                                                    <span className="text-xs text-slate-500">· {details.Runtime}</span>
                                                )}
                                                {details.Rated && details.Rated !== 'N/A' && (
                                                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-400"
                                                        style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                                                        {details.Rated}
                                                    </span>
                                                )}
                                            </div>
                                            <h2 className="text-2xl font-bold text-slate-100 leading-tight mb-3">
                                                {details.Title}
                                            </h2>

                                            {/* IMDb Rating */}
                                            {details.imdbRating && details.imdbRating !== 'N/A' && (
                                                <div className="flex items-center gap-2 mb-3">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1">
                                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                    </svg>
                                                    <span className="text-[#fbbf24] font-bold text-base">{details.imdbRating}</span>
                                                    <span className="text-slate-500 text-xs">/10</span>
                                                    {details.imdbVotes && details.imdbVotes !== 'N/A' && (
                                                        <span className="text-slate-500 text-xs">({details.imdbVotes} votes)</span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* Plot */}
                                        {details.Plot && details.Plot !== 'N/A' && (
                                            <p className="text-sm text-slate-400 leading-relaxed">
                                                {details.Plot}
                                            </p>
                                        )}

                                        {/* Meta info */}
                                        <div className="flex flex-col gap-2.5 pt-2 border-t border-white/5">
                                            <InfoRow label="Genre" value={details.Genre} />
                                            <InfoRow label="Director" value={details.Director} />
                                            <InfoRow label="Cast" value={details.Actors} />
                                            <InfoRow label="Language" value={details.Language} />
                                            <InfoRow label="Country" value={details.Country} />
                                            <InfoRow label="Awards" value={details.Awards} />
                                        </div>

                                        {/* CTA */}
                                        <div className="flex items-center gap-3 pt-2 mt-auto">
                                            <motion.button
                                                id="modal-fav-btn"
                                                onClick={toggleFav}
                                                whileTap={{ scale: 0.93 }}
                                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                                                style={{
                                                    background: favorited ? 'rgba(232,121,249,0.15)' : 'rgba(34,211,238,0.1)',
                                                    border: favorited ? '1px solid rgba(232,121,249,0.4)' : '1px solid rgba(34,211,238,0.3)',
                                                    color: favorited ? '#e879f9' : '#22d3ee',
                                                }}
                                            >
                                                <svg width="15" height="15" viewBox="0 0 24 24"
                                                    fill={favorited ? '#e879f9' : 'none'}
                                                    stroke={favorited ? '#e879f9' : '#22d3ee'} strokeWidth="2">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                                </svg>
                                                {favorited ? 'Remove from Favorites' : 'Add to Favorites'}
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
