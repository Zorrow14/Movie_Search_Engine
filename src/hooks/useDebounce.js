import { useState, useEffect } from 'react';

/**
 * Returns a debounced version of `value` that only updates
 * after the specified `delay` milliseconds have passed with no changes.
 */
export function useDebounce(value, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}
