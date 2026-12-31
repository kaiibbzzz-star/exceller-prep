// Product search API. Treat this file as read-only.
// TODO: add sorting by price.
const PRODUCTS = [
  'Laptop',
  'Laptop stand',
  'Phone',
  'Headphones',
  'Keyboard',
  'Monitor',
  'Mouse',
];

export function searchProducts(query) {
  const q = query.trim().toLowerCase();
  return Promise.resolve(PRODUCTS.filter((name) => name.toLowerCase().includes(q)));
}
