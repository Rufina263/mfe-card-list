export async function fetchData(source, page, pageSize) {
    const skip = page * pageSize;
    const url = source === 'quotes'
        ? `https://dummyjson.com/quotes?limit=${pageSize}&skip=${skip}`
        : `https://dummyjson.com/todos?limit=${pageSize}&skip=${skip}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка при загрузке данных');
    const data = await response.json();
    const items = data.quotes ?? data.todos ?? [];
    const total = data.total ?? items.length;
    return { items, total };
}
