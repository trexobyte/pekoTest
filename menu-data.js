/* Peko Peko Eatery - full menu data */
const PEKO_MENU = [
    {
        id: 'recommended',
        title: 'Recommended',
        icon: '<i class="fa-solid fa-star"></i>',
        entries: [
            { kind: 'item', id: 'shared-platter', name: 'The Shared Platter', price: 1100, desc: 'Smoky sausage, buff choila, wings, nuggets, sekuwa & fries.', photo: 'shared-platter' },
            { kind: 'item', id: 'hot-wings', name: 'Hot Chicken Wings', price: 380, desc: 'Crispy wings with our signature heat.', photo: 'wings' },
            { kind: 'item', id: 'buffalo-wings', name: 'Buffalo Wings', price: 380, desc: 'Classic buffalo sauce, bold and tangy.', photo: 'wings' },
            { kind: 'item', id: 'margherita', name: 'Margherita Pizza', price: 490, desc: 'Tomato, mozzarella, and fresh basil.', photo: 'pizza' },
            { kind: 'item', id: 'pepperoni-chicken', name: 'Pepperoni Pizza (Chicken)', price: 750, desc: 'Loaded pepperoni on a crisp base.', photo: 'pizza' },
            { kind: 'item', id: 'momo-chicken-steam', name: 'Chicken Mo:Mo (Steam)', price: 195, desc: 'Juicy chicken dumplings, steamed.', photo: 'momo-steam' },
            { kind: 'item', id: 'keema-chicken', name: 'Keema Noodles (Chicken)', price: 260, desc: 'Savory minced chicken over noodles.', photo: 'noodles' },
            { kind: 'item', id: 'sekuwa-buff-plate', name: 'Buff Sekuwa (Plate)', price: 410, desc: 'Char-grilled buff, Nepali classic.', photo: 'sekuwa-buff' },
        ],
    },
    {
        id: 'appetizers',
        title: 'Appetizers',
        icon: '<i class="fa-solid fa-drumstick-bite"></i>',
        entries: [
            { kind: 'item', id: 'shared-platter', name: 'The Shared Platter', price: 1100, desc: 'Perfect for sharing. Smoky sausage, buff choila, hot wings, nuggets, buff sekuwa & fries.', photo: 'shared-platter' },
            { kind: 'group', id: 'wings', name: 'Wings', photo: 'wings', desc: 'Crispy fried chicken wings - pick your sauce.', variants: [
                { id: 'hot-wings', label: 'Hot Chicken', price: 380 },
                { id: 'buffalo-wings', label: 'Buffalo', price: 380 },
            ]},
            { kind: 'item', id: 'chicken-takatak', name: 'Chicken Takatak', price: 485, desc: 'Sizzling spiced chicken off the griddle.', photo: 'appetizer' },
            { kind: 'item', id: 'singapore-chicken', name: 'Singapore Chicken', price: 490, desc: 'Singapore style chicken.', photo: 'appetizer' },
            { kind: 'item', id: 'timur-chicken', name: 'Timur Chicken', price: 400, desc: 'Chicken with Nepali Timur spices.', photo: 'appetizer' },
            { kind: 'item', id: 'jhaneko-chicken', name: 'Jhaneko Chicken', price: 450, desc: 'Sizzling spiced jhaneko chicken.', photo: 'appetizer' },
            { kind: 'item', id: 'chicken-chilly-bone', name: 'Chicken Chilly with Bone', price: 330, desc: 'Classic chicken chilly with bone.', photo: 'appetizer' },
            { kind: 'item', id: 'chicken-chilly-boneless', name: 'Chicken Chilly Boneless', price: 360, desc: 'Boneless chicken in chili sauce.', photo: 'appetizer' },
            { kind: 'item', id: 'fried-chicken-sausage', name: 'Fried Chicken Sausage (4pcs/Plate)', price: 260, desc: 'Crispy fried chicken sausage.', photo: 'appetizer' },
            { kind: 'item', id: 'chicken-sausage-chilly', name: 'Chicken Sausage Chilly (4pcs/Plate)', price: 310, desc: 'Spicy chicken sausage slices.', photo: 'appetizer' },
            { kind: 'item', id: 'chicken-pop-corn', name: 'Chicken POP Corn', price: 390, desc: 'Crispy bite-sized chicken popcorn.', photo: 'appetizer' },
        ],
    },
    {
        id: 'snacks',
        title: 'Snacks',
        icon: '<i class="fa-solid fa-burger"></i>',
        entries: [
            { kind: 'item', id: 'fried-buff-sausage', name: 'Fried Buff Sausage (4pcs/Plate)', price: 240, desc: 'Golden fried buff sausages.', photo: 'snacks' },
            { kind: 'item', id: 'buff-sausage-chilly', name: 'Buff Sausage Chilly (4pcs/Plate)', price: 290, desc: 'Spicy buff sausage slices.', photo: 'snacks' },
            { kind: 'item', id: 'buff-sukuti-sadeko', name: 'Buff Sukuti Sadeko', price: 370, desc: 'Smoky dried buff with spices.', photo: 'snacks' },
            { kind: 'item', id: 'fish-finger', name: 'Fish Finger', price: 370, desc: 'Crispy fish strips, snack-ready.', photo: 'snacks' },
            { kind: 'item', id: 'corn-dog', name: 'Corn Dog', price: 175, desc: 'Classic corn dog, fun and filling.', photo: 'snacks' },
        ],
    },
    {
        id: 'momo',
        title: 'Mo:Mo',
        icon: '<i class="fa-solid fa-fire"></i>',
        note: 'All prices in Rs.',
        entries: [
            { kind: 'group', id: 'momo-steam', name: 'Steam Mo:Mo', photo: 'momo-steam', desc: 'Classic steamed dumplings - veg, buff, or chicken.', variants: [
                { id: 'momo-veg-steam', label: 'Veg', price: 160 },
                { id: 'momo-buff-steam', label: 'Buff', price: 180 },
                { id: 'momo-chicken-steam', label: 'Chicken', price: 195 },
            ]},
            { kind: 'group', id: 'momo-jhol', name: 'Jhol Mo:Mo', photo: 'momo-jhol', desc: 'Dumplings in spicy jhol broth.', variants: [
                { id: 'momo-veg-jhol', label: 'Veg', price: 195 },
                { id: 'momo-buff-jhol', label: 'Buff', price: 220 },
                { id: 'momo-chicken-jhol', label: 'Chicken', price: 235 },
            ]},
            { kind: 'group', id: 'momo-fried', name: 'Fried Mo:Mo', photo: 'momo-fried', desc: 'Crispy fried dumplings - same style, pick your filling.', variants: [
                { id: 'momo-veg-fried', label: 'Veg', price: 180 },
                { id: 'momo-buff-fried', label: 'Buff', price: 200 },
                { id: 'momo-chicken-fried', label: 'Chicken', price: 220 },
            ]},
            { kind: 'group', id: 'momo-chilly', name: 'Chilly Mo:Mo', photo: 'momo-chilly', desc: 'Dumplings tossed in chili sauce.', variants: [
                { id: 'momo-veg-chilly', label: 'Veg', price: 210 },
                { id: 'momo-buff-chilly', label: 'Buff', price: 240 },
                { id: 'momo-chicken-chilly', label: 'Chicken', price: 255 },
            ]},
            { kind: 'group', id: 'momo-kothey', name: 'Kothey Mo:Mo', photo: 'momo-kothey', desc: 'Pan-seared kothey style dumplings.', variants: [
                { id: 'momo-veg-kothey', label: 'Veg', price: 200 },
                { id: 'momo-buff-kothey', label: 'Buff', price: 230 },
                { id: 'momo-chicken-kothey', label: 'Chicken', price: 245 },
            ]},
            { kind: 'group', id: 'momo-sadeko', name: 'Sadeko Mo:Mo', photo: 'momo-sadeko', desc: 'Dumplings tossed in Nepali sadeko spices.', variants: [
                { id: 'momo-veg-sadeko', label: 'Veg', price: 210 },
                { id: 'momo-buff-sadeko', label: 'Buff', price: 240 },
                { id: 'momo-chicken-sadeko', label: 'Chicken', price: 255 },
            ]},
        ],
    },
    {
        id: 'soup',
        title: 'Soup',
        icon: '<i class="fa-solid fa-bowl-food"></i>',
        entries: [
            { kind: 'group', id: 'soup', name: 'Soup', photo: 'soup', desc: 'Warm bowls to start your meal.', variants: [
                { id: 'soup-veg', label: 'Veg', price: 150 },
                { id: 'soup-mushroom', label: 'Mushroom', price: 220 },
                { id: 'soup-chicken', label: 'Chicken', price: 280 },
            ]},
        ],
    },
    {
        id: 'pizza',
        title: 'Pizza',
        icon: '<i class="fa-solid fa-pizza-slice"></i>',
        entries: [
            { kind: 'item', id: 'pizza-margherita', name: 'Margherita', price: 490, desc: 'Tomato, mozzarella, and fresh basil.', photo: 'pizza' },
            { kind: 'item', id: 'pizza-veggi', name: 'Veggi Lover', price: 550, desc: 'Garden vegetables on cheese base.', photo: 'pizza' },
            { kind: 'item', id: 'pizza-pepperoni-chicken', name: 'Pepperoni (Chicken)', price: 750, desc: 'Loaded chicken pepperoni.', photo: 'pizza' },
            { kind: 'item', id: 'pizza-chicken', name: 'Chicken', price: 590, desc: 'Classic chicken pizza.', photo: 'pizza' },
            { kind: 'item', id: 'pizza-pepperoni-pork', name: 'Pepperoni (Pork)', price: 990, desc: 'Pork pepperoni, fully loaded.', photo: 'pizza' },
        ],
    },
    {
        id: 'noodles',
        title: 'Keema Noodles',
        icon: '<i class="fa-solid fa-bowl-food"></i>',
        entries: [
            { kind: 'group', id: 'keema-noodles', name: 'Keema Noodles', photo: 'noodles', desc: 'Savory minced meat over noodles - pick your protein.', variants: [
                { id: 'keema-buff', label: 'Buff', price: 230 },
                { id: 'keema-chicken', label: 'Chicken', price: 260 },
                { id: 'keema-egg', label: 'Egg', price: 220 },
            ]},
        ],
    },
    {
        id: 'thukpa',
        title: 'Thukpa',
        icon: '<i class="fa-solid fa-bowl-food"></i>',
        entries: [
            { kind: 'group', id: 'thukpa', name: 'Thukpa', photo: 'thukpa', desc: 'Hearty noodle soup - choose your filling.', variants: [
                { id: 'thukpa-veg', label: 'Veg', price: 170 },
                { id: 'thukpa-egg', label: 'Egg', price: 185 },
                { id: 'thukpa-buff', label: 'Buff', price: 210 },
                { id: 'thukpa-chicken', label: 'Chicken', price: 210 },
                { id: 'thukpa-mixed', label: 'Mixed', price: 260 },
            ]},
        ],
    },
    {
        id: 'chowmein',
        title: 'Chowmein',
        icon: '<i class="fa-solid fa-bowl-rice"></i>',
        entries: [
            { kind: 'group', id: 'chowmein', name: 'Chowmein', photo: 'chowmein', desc: 'Stir-fried noodles - choose your protein.', variants: [
                { id: 'chowmein-veg', label: 'Veg', price: 165 },
                { id: 'chowmein-egg', label: 'Egg', price: 180 },
                { id: 'chowmein-buff', label: 'Buff', price: 200 },
                { id: 'chowmein-chicken', label: 'Chicken', price: 210 },
                { id: 'chowmein-mixed', label: 'Mixed', price: 250 },
            ]},
        ],
    },
    {
        id: 'fried-rice',
        title: 'Fried Rice',
        icon: '<i class="fa-solid fa-bowl-rice"></i>',
        entries: [
            { kind: 'group', id: 'fried-rice', name: 'Fried Rice', photo: 'fried-rice', desc: 'Wok-fried rice - choose your protein.', variants: [
                { id: 'fried-rice-veg', label: 'Veg', price: 160 },
                { id: 'fried-rice-egg', label: 'Egg', price: 190 },
                { id: 'fried-rice-chicken', label: 'Chicken', price: 220 },
                { id: 'fried-rice-buff', label: 'Buff', price: 210 },
                { id: 'fried-rice-mixed', label: 'Mixed', price: 270 },
            ]},
        ],
    },
    {
        id: 'sekuwa',
        title: 'Sekuwa',
        icon: '<i class="fa-solid fa-fire-flame-curved"></i>',
        entries: [
            { kind: 'group', id: 'sekuwa-buff', name: 'Buff Sekuwa', photo: 'sekuwa-buff', desc: 'Char-grilled buff - Nepali classic.', variants: [
                { id: 'sekuwa-buff-plate', label: 'Plate', price: 410 },
                { id: 'sekuwa-buff-500', label: '500g', price: 780 },
                { id: 'sekuwa-buff-1kg', label: '1kg', price: 1430 },
            ]},
            { kind: 'group', id: 'sekuwa-chicken', name: 'Chicken Sekuwa', photo: 'sekuwa-chicken', desc: 'Smoky grilled chicken sekuwa.', variants: [
                { id: 'sekuwa-chicken-plate', label: 'Plate', price: 380 },
                { id: 'sekuwa-chicken-500', label: '500g', price: 700 },
                { id: 'sekuwa-chicken-1kg', label: '1kg', price: 1300 },
            ]},
            { kind: 'group', id: 'sekuwa-pork', name: 'Pork Sekuwa', photo: 'sekuwa-pork', desc: 'Char-grilled pork sekuwa.', variants: [
                { id: 'sekuwa-pork-plate', label: 'Plate', price: 430 },
                { id: 'sekuwa-pork-500', label: '500g', price: 800 },
                { id: 'sekuwa-pork-1kg', label: '1kg', price: 1450 },
            ]},
        ],
    },
    {
        id: 'thali',
        title: 'Khana Thali',
        icon: '<i class="fa-solid fa-utensils"></i>',
        note: 'Pre-order only · Minimum 4 people required',
        entries: [
            { kind: 'group', id: 'thali', name: 'Khana Thali Set', photo: 'thali', desc: 'A delicious, authentic platter featuring Steamed Rice and Daal, served with Mixed Veggies, Saag, and your choice of main curry. Each set is served with a side of Creamy Curd, Crisp Papad, Fresh Salad, and our special House-made Pickles and Achar.', variants: [
                { id: 'thali-veg', label: 'Veg Paneer', price: 490 },
                { id: 'thali-chicken', label: 'Chicken', price: 490 },
                { id: 'thali-buff', label: 'Buff', price: 490 },
                { id: 'thali-fish', label: 'Fish', price: 540 },
                { id: 'thali-mutton', label: 'Mutton', price: 640 },
            ]},
        ],
    },
    {
        id: 'main-course',
        title: 'Main Course',
        icon: '<i class="fa-solid fa-utensils"></i>',
        entries: [
            { kind: 'item', id: 'grilled-chicken', name: 'Grilled Chicken', price: 690, desc: 'Juicy grilled chicken served with smooth mashed potatoes and tasty pan-fried veggies. Topped with a rich gravy and a roasted tomato for a delicious, comforting meal!', photo: 'main' },
            { kind: 'item', id: 'pork-chop', name: 'Pork Chop', price: 790, desc: 'Juicy grilled pork served with creamy mashed potatoes and tasty pan-fried veggies. Topped with a delicious tomato and wine sauce for a fancy, flavorful finish!', photo: 'main' },
            { kind: 'item', id: 'triple-rice', name: 'Triple Rice', price: 500, desc: 'A satisfying three-in-one meal featuring fluffy colored rice served with a side of crispy sweet and sour chicken. Accompanied by a warm bowl of chicken soup for the perfect comforting finish!', photo: 'main' },
            { kind: 'item', id: 'chicken-chips', name: 'Chicken & Chips', price: 450, desc: 'Crunchy fried chicken and hot, golden fries! Served with a fresh little salad and a tasty sauce for dipping. Simple and delicious!', photo: 'main' },
            { kind: 'item', id: 'chicken-sizzler', name: 'Chicken Sizzler', price: 550, desc: 'A sizzling plate of juicy grilled chicken and tasty noodles, served with golden grilled potatoes and fresh pan-fried veggies. All topped with a rich, savory brown sauce for a delicious smoky finish!', photo: 'main' },
        ],
    },
];

/** Flat lookup: orderable id → { id, name, price } */
const PEKO_ORDERABLES = (() => {
    const map = new Map();
    PEKO_MENU.forEach((cat) => {
        (cat.entries || []).forEach((entry) => {
            if (entry.kind === 'group') {
                entry.variants.forEach((v) => {
                    map.set(v.id, {
                        id: v.id,
                        name: `${entry.name} (${v.label})`,
                        price: v.price,
                    });
                });
            } else {
                map.set(entry.id, { id: entry.id, name: entry.name, price: entry.price });
            }
        });
    });
    return map;
})();

if (typeof module !== 'undefined') module.exports = { PEKO_MENU, PEKO_ORDERABLES };

