/* The three G.O.B. rows that api/_house.js carried until 1 Jan 2027. Only the
   suites read this: it keeps the pack-price and tax-included arithmetic tested
   while nothing on the site uses it. */

const PACK = { group: 'gob-2ml', qty: 2, price: 50 };

const FLAVOURS = [
  { key: 'lemon-cherry-gelato', name: 'Lemon Cherry Gelato', notes: 'Lemon / Cherry / Cream',
    blurb: 'Lemon candy and cherry syrup up front, then a creamy dessert finish with a light touch of gas.' },
  { key: 'purple-haze', name: 'Purple Haze', notes: 'Lavender / Berry',
    blurb: 'Sweet berry and lavender-like florals over spicy herbal tea, bright citrus zest and a dry pine finish.' },
  { key: 'strawberry-pie', name: 'Strawberry Pie', notes: 'Strawberry / Vanilla',
    blurb: 'Strawberry jam on buttery pastry, with vanilla sugar and a soft herbal finish. Sweet and bakery-rich without being heavy.' },
];

export const HOUSE_PRODUCTS = FLAVOURS.map((f) => {
  const img = (s) => `/img/gob/${f.key}-${s}`;
  const images = [img('packshot.jpg'), img('staged.jpg'), img('medallion.webp'), img('wrap.jpg')];
  return {
    id: `gob-${f.key}-2ml`,
    title: `G.O.B. ${f.name} 2 mL Disposable`,
    brand: 'G.O.B. Good Old Boys',
    type: 'Disposable Vape',
    tags: ['gob', 'house', 'vape', '2ml-disposable', f.key],
    price: 30,
    priceMax: 30,
    image: images[0],
    images,
    variants: [{ id: `gob-${f.key}-2ml`, title: '', price: 30, compareAt: null, available: true }],
    description: `${f.notes}. ${f.blurb} 2 mL disposable, black hardware, clear tank. $30 each or any 2 for $50, mix the flavours, Indiana sales tax included. Hand-delivered in Indiana, paid in cash at the door, with a valid 21+ photo ID checked before hand-over. Sold by Legal-Leaf Market.`,
    ageRestricted: true,
    localStock: true,
    taxIncluded: true,
    pack: PACK,
  };
});
