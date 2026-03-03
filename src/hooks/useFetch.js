import { useState, useEffect, useRef, useCallback } from 'react';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export function useFetch() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const abortRef = useRef(null);

    const search = useCallback(async (query, page = 1) => {
        if (!query || query.trim().length < 2) {
            setData(null);
            return null;
        }

        if (abortRef.current) abortRef.current.abort();
        abortRef.current = new AbortController();

        setLoading(true);
        setError(null);

        try {
            const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query.trim())}&page=${page}`;
            const res = await fetch(url, { signal: abortRef.current.signal });
            const json = await res.json();

            if (json.Response === 'False') {
                setError(json.Error || 'No results found.');
                setData(null);
                return null;
            }

            setData(json);
            return json;
        } catch (err) {
            if (err.name !== 'AbortError') {
                setError('Failed to fetch. Please check your connection.');
                setData(null);
            }
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchById = useCallback(async (imdbID) => {
        if (!imdbID) return null;

        setLoading(true);
        setError(null);

        try {
            const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;
            const res = await fetch(url);
            const json = await res.json();

            if (json.Response === 'False') {
                setError(json.Error || 'Details not found.');
                return null;
            }

            return json;
        } catch {
            setError('Failed to load details.');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, search, fetchById };
}
