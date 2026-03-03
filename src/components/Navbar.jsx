import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
    const { favorites } = useFavorites();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="nav-blur fixed top-0 left-0 right-0 z-50 h-16">
            <div className="max-w-screen-xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center glow-cyan"
                        style={{ background: 'linear-gradient(135deg, #22d3ee, #818cf8)' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-gradient-cyan tracking-tight">
                        CineSearch
                    </span>
                </Link>

                {/* Nav Links */}
                <div className="flex items-center gap-1">
                    <Link
                        to="/"
                        id="nav-home"
                        className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/')
                                ? 'text-[#22d3ee] bg-[#22d3ee11]'
                                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                            }`}
                    >
                        Home
                        {isActive('/') && (
                            <motion.div
                                layoutId="nav-indicator"
                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#22d3ee]"
                            />
                        )}
                    </Link>

                    <Link
                        to="/favorites"
                        id="nav-favorites"
                        className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/favorites')
                                ? 'text-[#e879f9] bg-[#e879f911]'
                                : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                            }`}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill={isActive('/favorites') ? '#e879f9' : 'none'}
                            stroke={isActive('/favorites') ? '#e879f9' : 'currentColor'} strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        Favorites
                        {favorites.length > 0 && (
                            <motion.span
                                key={favorites.length}
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #e879f9, #f472b6)', color: '#fff' }}
                            >
                                {favorites.length}
                            </motion.span>
                        )}
                        {isActive('/favorites') && (
                            <motion.div
                                layoutId="nav-indicator"
                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#e879f9]"
                            />
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
}
