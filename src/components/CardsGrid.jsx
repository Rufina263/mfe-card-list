import React from 'react';
import "./CardsGrid.css"


export default function CardsGrid({ items, source }) {
    return (
        <div className="cards-grid">
            {items.map((item, idx) => {
                if (source === 'quotes') {
                    return <quote-card key={idx} quote={item.quote} author={item.author}></quote-card>;
                } else {
                    const title = item.todo ?? item.title ?? `#${item.id}`;
                    return <todo-card key={idx} title={title} completed={item.completed}></todo-card>;
                }
            })}
        </div>
    );
}
