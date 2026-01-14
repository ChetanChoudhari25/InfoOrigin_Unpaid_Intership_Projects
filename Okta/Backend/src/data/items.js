// src/data/items.js
let items = [
  { id: 1, name: 'First item' },
  { id: 2, name: 'Second item' },
];

module.exports = {
  getAll: () => items,
  getById: (id) => items.find((i) => i.id === id),
  add: (item) => {
    items.push(item);
    return item;
  },
  update: (id, patch) => {
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...patch, id };
    return items[idx];
  },
  remove: (id) => {
    items = items.filter((i) => i.id !== id);
  },
};
