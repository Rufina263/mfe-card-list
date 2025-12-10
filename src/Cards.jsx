import React, { useState, useEffect } from 'react';
import { fetchData } from './api/fetchData';
import { useSourceListener } from './hooks/useSourceListener';
import CardsGrid from './components/CardsGrid';
import Pagination from './components/Pagination';

const PAGE_SIZE = 15;

export default function Cards() {
    const [source, setSource] = useState('quotes');
    const [page, setPage] = useState(0);
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useSourceListener(setSource, setPage);

    useEffect(() => {
        import('wc_cards/init').catch(() => {});
    }, []);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetchData(source, page, PAGE_SIZE)
            .then(({ items, total }) => {
                setItems(items);
                setTotal(total);
                setLoading(false);
            })
            .catch(e => {
                setError(e.message);
                setLoading(false);
            });
    }, [source, page]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [page]);

    const next = () => { if ((page + 1) * PAGE_SIZE < total) setPage(p => p + 1); };
    const prev = () => { if (page > 0) setPage(p => p - 1); };

    return (
        <>
            {loading && <div>Загрузка...</div>}
            {error && <div style={{ color: 'red' }}>Ошибка: {error}</div>}

            <CardsGrid items={items} source={source} />
            <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPrev={prev} onNext={next} />
        </>
    );
}
