import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import "./Pagination.css"

export default function Pagination({ page, pageSize, total, onPrev, onNext }) {
    return (
        <div className="pagination">
            <button className='pagination-button' onClick={onPrev} disabled={page === 0}>
                <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <div>{(page + 1) * pageSize} / {total}</div>
            <button className='pagination-button' onClick={onNext} disabled={(page + 1) * pageSize >= total}>
                <FontAwesomeIcon icon={faChevronRight} />
            </button>
        </div>
    );
}
