import { useState } from 'react';
import { motion } from 'framer-motion';
import { useFavorites } from '../context/FavoritesContext';

const FALLBACK_IMAGE = 'https://placehold.co/300x445/0f172a/475569?text=No+Poster';

export default function MediaCard({ movie, onClick }) {
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const [imgError, setImgError] = useState(false);
    const favorited = isFavorite(movie.imdbID);

    const posterSrc =
        !movie.Poster || movie.Poster === 'N/A' || imgError
            ? FALLBACK_IMAGE
            : movie.Poster;

    const toggleFavorite = (e) => {
        e.stopPropagation();
        if (favorited) {
            removeFavorite(movie.imdbID);
        } else {
            addFavorite(movie);
        }
    };

    return (
        <div
            id={`card-${movie.imdbID}`}
            onClick={() => onClick(movie)}
            className="group relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
            style={{
                background: 'rgba(15,23,42,0.85)',
                border: '1px solid rgba(255,255,255,0.06)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            }}
        >
            {/* Poster */}
            <div className="relative aspect-[2/3] overflow-hidden">
                <img
                    src={posterSrc}
                    alt={movie.Title}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Type badge */}
                {movie.Type && (
                    <div className="absolute top-2 left-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                            style={{
                                background: 'rgba(2,6,23,0.85)',
                                border: '1px solid rgba(34,211,238,0.3)',
                                color: '#22d3ee',
                            }}>
                            {movie.Type}
                        </span>
                    </div>
                )}

                {/* Year badge */}
                {movie.Year && (
                    <div className="absolute top-2 right-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold"
                            style={{
                                background: 'rgba(2,6,23,0.85)',
                                color: '#94a3b8',
                                border: '1px solid rgba(255,255,255,0.06)',
                            }}>
                            {movie.Year}
                        </span>
                    </div>
                )}

                {/* Heart button */}
                <motion.button
                    id={`fav-btn-${movie.imdbID}`}
                    onClick={toggleFavorite}
                    whileTap={{ scale: 0.8 }}
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                        background: favorited ? 'rgba(232,121,249,0.2)' : 'rgba(2,6,23,0.8)',
                        border: favorited ? '1px solid rgba(232,121,249,0.5)' : '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(8px)',
                    }}
                    aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <motion.svg
                        width="16" height="16" viewBox="0 0 24 24"
                        initial={false}
                        animate={{
                            fill: favorited ? '#e879f9' : 'none',
                            stroke: favorited ? '#e879f9' : '#94a3b8',
                        }}
                        transition={{ duration: 0.2 }}
                        strokeWidth="2"
                    >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </motion.svg>
                </motion.button>
            </div>

            {/* Info */}
            <div className="p-3">
                <h3 className="text-sm font-semibold text-slate-100 line-clamp-2 leading-snug group-hover:text-[#22d3ee] transition-colors duration-200">
                    {movie.Title}
                </h3>
            </div>
        </div>
    );
}
