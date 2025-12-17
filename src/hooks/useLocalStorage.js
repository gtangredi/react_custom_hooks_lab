import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? item : initialValue;
        } catch (error) {
            return initialValue;
        }
    });

    useEffect(() => {
        window.localStorage.setItem(key, storedValue);
    }, [key, storedValue]);

    return [ storedValue, setStoredValue ];
}
