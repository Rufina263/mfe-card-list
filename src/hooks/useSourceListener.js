import { useEffect } from 'react';

export function useSourceListener(setSource, setPage) {
    useEffect(() => {
        const handler = (e) => {
            setSource(e.detail.sourceKey || 'quotes');
            setPage(0);
        };
        window.addEventListener('mfe:source:changed', handler);
        return () => window.removeEventListener('mfe:source:changed', handler);
    }, [setSource, setPage]);
}
