export const storeName = 'Office Canteen';

// Prices are in rupees. Use null for a dish without a listed price.
// diet is 'veg', 'egg', or 'non-veg'. It sets the badge and the menu filters.
export const menu = [
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    tagline: 'Fluffy rice, tossed hot in the wok',
    items: [
      { id: 'veg-fried-rice', name: 'Veg Fried Rice', price: 80, diet: 'veg', description: 'Rice tossed with crunchy vegetables' },
      { id: 'egg-fried-rice', name: 'Egg Fried Rice', price: 90, diet: 'egg', description: 'Rice tossed with scrambled egg' },
      { id: 'chicken-fried-rice', name: 'Chicken Fried Rice', price: 100, diet: 'non-veg', description: 'Rice tossed with chicken pieces' },
      { id: 'double-egg-fried-rice', name: 'Double Egg Fried Rice', price: 100, diet: 'egg', description: 'Rice tossed with two eggs' },
      { id: 'double-egg-chicken-fried-rice', name: 'Double Egg Chicken Fried Rice', price: 110, diet: 'non-veg', description: 'Rice with two eggs and chicken' },
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    tagline: 'Springy noodles with a smoky wok finish',
    items: [
      { id: 'veg-noodles', name: 'Veg Noodles', price: 80, diet: 'veg', description: 'Noodles tossed with crunchy vegetables' },
      { id: 'egg-noodles', name: 'Egg Noodles', price: 90, diet: 'egg', description: 'Noodles tossed with scrambled egg' },
      { id: 'chicken-noodles', name: 'Chicken Noodles', price: 100, diet: 'non-veg', description: 'Noodles tossed with chicken pieces' },
      { id: 'double-egg-noodles', name: 'Double Egg Noodles', price: 100, diet: 'egg', description: 'Noodles tossed with two eggs' },
      { id: 'double-egg-chicken-noodles', name: 'Double Egg Chicken Noodles', price: 110, diet: 'non-veg', description: 'Noodles with two eggs and chicken' },
    ],
  },
];
