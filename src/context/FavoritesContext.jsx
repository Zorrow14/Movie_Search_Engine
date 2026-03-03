import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        try {
            const stored = localStorage.getItem('cinesearch_favorites');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cinesearch_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (item) => {
        setFavorites((prev) => {
            if (prev.some((f) => f.imdbID === item.imdbID)) return prev;
            return [item, ...prev];
        });
    };

    const removeFavorite = (imdbID) => {
        setFavorites((prev) => prev.filter((f) => f.imdbID !== imdbID));
    };

    const isFavorite = (imdbID) => favorites.some((f) => f.imdbID === imdbID);

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
    const ctx = useContext(FavoritesContext);
    if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
    return ctx;
}
