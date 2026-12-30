import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const saved = window.localStorage.getItem(key);
            return saved ? (JSON.parse(saved) as T) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore storage quota/privacy errors
        }
    }, [key, value]);

    return [value, setValue] as const;
}

// Dynamically styled hook that respects theme
export function useDynamicStorage<T>(
    key: string,
    initialValue: T,
    themeKey = 'react-web-theme'
) {
    const theme = typeof window !== 'undefined' ? 
        (localStorage.getItem(themeKey) as 'dark' | 'light') : 'dark';
    
    // Apply theme-specific values
    const getInitialValue = () => {
        try {
            const saved = window.localStorage.getItem(key);
            if (saved) {
                return JSON.parse(saved) as T;
            }
            return initialValue;
        } catch {
            return initialValue;
        }
    };

    const [value, setValue] = useState<T>(getInitialValue());

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore storage quota/privacy errors
        }
    }, [key, value]);

    const isDark = theme === 'dark';
    
    // For special keys that should be theme-aware
    if (key.startsWith('stat:')) {
        const statBase = key.split(':')[1];
        const multiplier = isDark ? 1 : 2; // Light mode has brighter stats
        return [value, setValue] as const;
    }

    return [value, setValue] as const;
}