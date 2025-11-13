import { useEffect, useState } from 'react';
import { fetchTankLevel } from '../services/tank-level';

const REFRESH_INTERVAL: number = 5000; // 5 seconds

export function useTankLevel() {
    const [level, setLevel] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

    async function loadTankLevel() {
        try {
            setError(null);
            const data = await fetchTankLevel();
            setLevel(data.level);
            setLastUpdate(new Date());
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Falha ao buscar nível do tanque';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadTankLevel();

        const interval = setInterval(() => {
            loadTankLevel();
        }, REFRESH_INTERVAL);

        return () => clearInterval(interval);
    }, []);

    return {
        level,
        isLoading,
        error,
        lastUpdate,
    };
}
