import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import MediaGrid from '../components/MediaGrid';
import DetailModal from '../components/DetailModal';
import LoadMoreButton from '../components/LoadMoreButton';

const RESULTS_PER_PAGE = 10; // OMDb returns 10 per page

export default function Home() {
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [allResults, setAllResults] = useState([]);
    const [totalResults, setTotalResults] = useState(0);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [filters, setFilters] = useState({ year: '', type: '' });
    const prevQueryRef = useRef('');

    const debouncedQuery = useDebounce(query, 500);
    const { loading, error, search } = useFetch();

    // When debounced query changes, reset and fetch page 1
    useEffect(() => {
        if (!debouncedQuery || debouncedQuery.trim().length < 2) {
            setAllResults([]);
            setTotalResults(0);
            setPage(1);
            prevQueryRef.current = '';
            return;
        }

        // Reset when query changes
        if (debouncedQuery !== prevQueryRef.current) {
            prevQueryRef.current = debouncedQuery;
            setPage(1);
            search(debouncedQuery, 1).then((res) => {
                if (res) {
                    setAllResults(res.Search || []);
                    setTotalResults(parseInt(res.totalResults, 10) || 0);
                } else {
                    setAllResults([]);
                    setTotalResults(0);
                }
            });
        }
    }, [debouncedQuery, search]);

    // Load more
    const handleLoadMore = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        search(debouncedQuery, nextPage).then((res) => {
            if (res && res.Search) {
                setAllResults((prev) => {
                    const ids = new Set(prev.map((m) => m.imdbID));
                    const newOnes = res.Search.filter((m) => !ids.has(m.imdbID));
                    return [...prev, ...newOnes];
                });
            }
        });
    };

    // Client-side filtering using useMemo
    const filteredResults = useMemo(() => {
        return allResults.filter((movie) => {
            const matchYear = filters.year ? movie.Year?.startsWith(filters.year) : true;
            const matchType = filters.type ? movie.Type === filters.type : true;
            return matchYear && matchType;
        });
    }, [allResults, filters]);

    const hasMore = allResults.length < totalResults;
    const showResults = filteredResults.length > 0;
    const showEmpty = debouncedQuery.trim().length >= 2 && !loading && !showResults;

    return (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
            {/* Hero Header */}
            <div className="text-center mb-10">
                <motion.h1
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3"
                >
                    <span className="text-gradient-cyan">Discover</span>{' '}
                    <span className="text-slate-100">Movies</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="text-slate-400 text-base sm:text-lg max-w-lg mx-auto"
                >
                    Search across thousands of movies, series, and episodes in real time.
                </motion.p>
            </div>

            {/* Search Bar */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.45 }}
                className="mb-6"
            >
                <SearchBar value={query} onChange={setQuery} loading={loading} />
            </motion.div>

            {/* Filter Bar — shown only when results exist */}
            <AnimatePresence>
                {allResults.length > 0 && (
                    <motion.div
                        key="filterbar"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-6 overflow-hidden"
                    >
                        <FilterBar filters={filters} onChange={setFilters} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Results count */}
            {showResults && (
                <div className="mb-4 text-sm text-slate-500">
                    Showing <span className="text-slate-300 font-medium">{filteredResults.length}</span>
                    {totalResults > 0 && <> of <span className="text-slate-300 font-medium">{totalResults}</span> results</>}
                    {' '}for <span className="text-[#22d3ee] font-medium">"{debouncedQuery}"</span>
                </div>
            )}

            {/* Error state */}
            <AnimatePresence>
                {error && !loading && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-3 py-20 text-center"
                    >
                        <div className="text-5xl mb-2">🎬</div>
                        <h3 className="text-lg font-semibold text-slate-300">{error}</h3>
                        <p className="text-sm text-slate-500">Try a different title or check your API key.</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Empty search state */}
            <AnimatePresence>
                {showEmpty && !error && (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-3 py-20 text-center"
                    >
                        <div className="text-5xl mb-2">🔍</div>
                        <h3 className="text-lg font-semibold text-slate-300">No results found</h3>
                        <p className="text-sm text-slate-500">We couldn't find anything for "{debouncedQuery}".</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Default prompt when no query */}
            <AnimatePresence>
                {!debouncedQuery && !loading && (
                    <motion.div
                        key="prompt"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4 py-24 text-center"
                    >
                        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-2"
                            style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.1), rgba(129,140,248,0.1))', border: '1px solid rgba(34,211,238,0.15)' }}>
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.5">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-slate-300">Start searching</h3>
                        <p className="text-sm text-slate-500 max-w-xs">
                            Type a movie title, actor name, or keyword to explore the world of cinema.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 mt-2">
                            {['Inception', 'The Dark Knight', 'Interstellar', 'Marvel'].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setQuery(s)}
                                    className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-[#22d3ee] transition-all duration-150"
                                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Media Grid */}
            <MediaGrid movies={filteredResults} onCardClick={setSelectedMovie} />

            {/* Load More */}
            {!error && showResults && (
                <LoadMoreButton onClick={handleLoadMore} loading={loading} hasMore={hasMore} />
            )}

            {/* Detail Modal */}
            <DetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        </div>
    );
}
