const db = require('./database/db');

const products = [
    {
        name: 'The Everyday Trench',
        slug: 'everyday-trench',
        category: 'Outerwear',
        description: 'A relaxed, water-resistant layer cut for changing seasons.',
        price: 198,
        compareAt: 248,
        image: 'https://images.unsplash.com/photo-1548624149-f3221d1680ce?auto=format&fit=crop&w=900&q=85',
        badge: 'Bestseller',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Stone', 'Black'],
        featured: 1,
        stock: 18
    },
    {
        name: 'Soft Structure Blazer',
        slug: 'soft-structure-blazer',
        category: 'Outerwear',
        description: 'Easy tailoring in a softly structured, all-season fabric.',
        price: 164,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85',
        badge: 'New',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Oat', 'Charcoal'],
        featured: 1,
        stock: 12
    },
    {
        name: 'Ribbed Everyday Tank',
        slug: 'ribbed-everyday-tank',
        category: 'Tops',
        description: 'A considered essential in soft, breathable organic cotton.',
        price: 42,
        image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['White', 'Espresso'],
        featured: 1,
        stock: 34
    },
    {
        name: 'Relaxed Cotton Shirt',
        slug: 'relaxed-cotton-shirt',
        category: 'Tops',
        description: 'Crisp cotton, a little extra room, and endless ways to wear it.',
        price: 88,
        image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85',
        badge: 'New',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Cloud', 'Blue'],
        featured: 1,
        stock: 22
    },
    {
        name: 'The Wide-Leg Trouser',
        slug: 'wide-leg-trouser',
        category: 'Bottoms',
        description: 'A fluid drape and a high-rise fit made for everyday ease.',
        price: 118,
        image: 'https://images.unsplash.com/photo-1506629905607-d9c297d14e4f?auto=format&fit=crop&w=900&q=85',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Black', 'Sand'],
        featured: 1,
        stock: 16
    },
    {
        name: 'Weekend Knit',
        slug: 'weekend-knit',
        category: 'Tops',
        description: 'A light, breathable knit for slow mornings and late plans.',
        price: 126,
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Oat', 'Moss'],
        featured: 0,
        stock: 9
    },
    {
        name: 'Everywhere Tote',
        slug: 'everywhere-tote',
        category: 'Accessories',
        description: 'A sturdy, thoughtfully sized carryall for wherever the day goes.',
        price: 54,
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85',
        badge: 'Low stock',
        sizes: ['One size'],
        colors: ['Natural'],
        featured: 0,
        stock: 7
    },
    {
        name: 'Sculpted Hoop Set',
        slug: 'sculpted-hoop-set',
        category: 'Accessories',
        description: 'Lightweight, sculptural hoops with a softly polished finish.',
        price: 38,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
        sizes: ['One size'],
        colors: ['Gold'],
        featured: 0,
        stock: 24
    }
];

const insert = db.prepare(`
    INSERT OR IGNORE INTO products
    (name, slug, category, description, price, compareAt,
     image, badge, sizes, colors, featured, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const seedProducts = db.transaction(() => {
    for (const p of products) {
        insert.run(
            p.name,
            p.slug,
            p.category,
            p.description,
            p.price,
            p.compareAt || null,
            p.image,
            p.badge || null,
            JSON.stringify(p.sizes),
            JSON.stringify(p.colors),
            p.featured,
            p.stock
        );
    }
});

seedProducts();

console.log('Successfully added sample products to SQLite!');
console.log('Total sample products:', products.length);