/**
 * ============================================================
 * MENU DATA — PLACEHOLDER SAMPLES
 * ------------------------------------------------------------
 * IMPORTANT: The entries below are REALISTIC PLACEHOLDERS so the
 * section can be presented. They are NOT the actual Mayflower
 * menu. Every item is marked `sample: true`. To publish the real
 * menu, replace the items below (and set `sample: false`).
 *
 * Editable fields per item:
 *   name, description, price (string, e.g. "₹250"), sample
 * Prices use "₹" and are indicative only until confirmed.
 * ============================================================
 */

export type MenuItem = {
  name: string
  description: string
  price: string
  sample: boolean
}

export type MenuCategory = {
  id: string
  label: string
  description?: string
  items: MenuItem[]
}

export const menuNote =
  'Menu currently shown as a sample. Our full menu changes with the seasons — ask us about today\'s specials.'

export const menuCategories: MenuCategory[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    description: 'Morning classics, cooked fresh.',
    items: [
      { name: 'Farmhouse Platter', description: 'Eggs any style, toast, sautéed vegetables and choice of side.', price: '₹350', sample: true },
      { name: 'Masala Dosa', description: 'Crisp dosa with potato filling, sambar and chutneys.', price: '₹180', sample: true },
      { name: 'French Toast', description: 'Thick-cut bread, maple drizzle and seasonal fruit.', price: '₹290', sample: true },
    ],
  },
  {
    id: 'brunch',
    label: 'Brunch',
    description: 'Late-morning favourites to share.',
    items: [
      { name: 'Mayflower Benedict', description: 'Poached eggs, toasted English muffin and hollandaise.', price: '₹420', sample: true },
      { name: 'Continental Breakfast', description: 'Pastry basket, butter, jam, fruit and hot beverage.', price: '₹380', sample: true },
      { name: 'Green Eggs & Toast', description: 'Herbed scrambled eggs on sourdough with greens.', price: '₹330', sample: true },
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch',
    description: 'Midday favourites, served with care.',
    items: [
      { name: 'Chef\'s Lunch Bowl', description: 'Grains, seasonal vegetables and a choice of protein.', price: '₹450', sample: true },
      { name: 'Classic Club Sandwich', description: 'Triple-decker with fries and a house dip.', price: '₹360', sample: true },
      { name: 'Paneer Tikka Wrap', description: 'Grilled paneer, mint chutney and salad in a soft wrap.', price: '₹340', sample: true },
    ],
  },
  {
    id: 'dinner',
    label: 'Dinner',
    description: 'A warm evening menu for relaxed meals.',
    items: [
      { name: 'Grilled Chicken Steak', description: 'Herb-grilled chicken, creamy mash and seasonal vegetables.', price: '₹520', sample: true },
      { name: 'Veggie Stir-Fry', description: 'Market vegetables in a soy-ginger glaze, steamed rice.', price: '₹410', sample: true },
      { name: 'Spaghetti Aglio Olio', description: 'Garlic, chilli and olive oil over al dente pasta.', price: '₹430', sample: true },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    description: 'End your meal with something memorable.',
    items: [
      { name: 'Warm Chocolate Brownie', description: 'Served with a scoop of vanilla ice cream.', price: '₹280', sample: true },
      { name: 'Tiramisu', description: 'Classic espresso-soaked layers of mascarpone.', price: '₹320', sample: true },
      { name: 'Seasonal Fruit Platter', description: 'A fresh selection of the day\'s fruits.', price: '₹260', sample: true },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee',
    description: 'Freshly prepared coffee, any time of day.',
    items: [
      { name: 'Espresso', description: 'Double shot of house-roast espresso.', price: '₹160', sample: true },
      { name: 'Cappuccino', description: 'Velvety steamed milk over espresso.', price: '₹200', sample: true },
      { name: 'Cold Brew', description: 'Slow-steeped and served chilled.', price: '₹220', sample: true },
    ],
  },
  {
    id: 'small-plates',
    label: 'Small Plates',
    description: 'Shareable plates, made for grazing.',
    items: [
      { name: 'Crispy Potato Skins', description: 'Loaded with cheese and chives, sour cream on the side.', price: '₹260', sample: true },
      { name: 'Garlic Mushroom Bruschetta', description: 'Sautéed mushrooms on toasted bread.', price: '₹290', sample: true },
      { name: 'Paneer Tikka', description: 'Char-grilled cottage cheese with mint chutney.', price: '₹310', sample: true },
    ],
  },
  {
    id: 'quick-bites',
    label: 'Quick Bites',
    description: 'Fast, satisfying bites for busy days.',
    items: [
      { name: 'Veg Burger', description: 'House-made patty with lettuce, tomato and special sauce.', price: '₹280', sample: true },
      { name: 'Loaded Fries', description: 'Fries with cheese sauce and herbs.', price: '₹230', sample: true },
      { name: 'Falafel Wrap', description: 'Crisp falafel with tahini and salad.', price: '₹300', sample: true },
    ],
  },
  {
    id: 'vegetarian',
    label: 'Vegetarian',
    description: 'Plenty of vegetarian-friendly choices.',
    items: [
      { name: 'Veg Biryani', description: 'Fragrant rice cooked with vegetables and mild spices.', price: '₹380', sample: true },
      { name: 'Margherita Pizza', description: 'Wood-fired base, tomato, basil and mozzarella.', price: '₹390', sample: true },
      { name: 'Dal Makhani', description: 'Slow-cooked black lentils with butter and cream.', price: '₹340', sample: true },
    ],
  },
  {
    id: 'vegan',
    label: 'Vegan',
    description: 'A variety of choices for plant-based diners.',
    items: [
      { name: 'Buddha Bowl', description: 'Quinoa, roasted vegetables, chickpeas and tahini.', price: '₹420', sample: true },
      { name: 'Vegan Burger', description: 'Plant-based patty with fresh toppings.', price: '₹310', sample: true },
      { name: 'Fresh Juice of the Day', description: 'Pressed to order, no added sugar.', price: '₹210', sample: true },
    ],
  },
]
