// Swap this module for an API adapter when the FastAPI service is ready.
export const categories = ['All', 'Small plates', 'Mains', 'Drinks', 'Sweet things']
export const dishes = [
  { id: 'samosa', name: 'Samosa chaat', category: 'Small plates', price: 220, veg: true, tag: 'Café favourite', description: 'Crisp samosa, whipped yoghurt, tamarind & mint', image: 'photo-1601050690597-df0568f70950' },
  { id: 'paneer-tikka', name: 'Paneer tikka', category: 'Small plates', price: 290, veg: true, tag: 'Smoky & soft', description: 'Charred cottage cheese, green chutney, lime', image: 'photo-1567188040759-fb8a883dc6d8' },
  { id: 'corn-chaat', name: 'Masala corn ribs', category: 'Small plates', price: 240, veg: true, tag: 'A little zing', description: 'Sweet corn, chilli butter, chaat masala', image: 'photo-1551754655-cd27e38d2076' },
  { id: 'chicken-tikka', name: 'Chicken tikka', category: 'Small plates', price: 340, veg: false, tag: 'Clay-oven roasted', description: 'Yoghurt-marinated chicken, smoked tomato chutney', image: 'photo-1599487488170-d11ec9c172f0' },
  { id: 'thali', name: 'The Maati thali', category: 'Mains', price: 480, veg: true, tag: 'A little bit of everything', description: 'Daily dal, seasonal sabzi, rice, roti & pickle', image: 'photo-1546833999-b9f581a1996d' },
  { id: 'butter-paneer', name: 'Butter paneer bowl', category: 'Mains', price: 420, veg: true, tag: 'Comfort, sorted', description: 'Silky tomato gravy, paneer, basmati rice', image: 'photo-1631452180519-c014fe946bc7' },
  { id: 'chicken-biryani', name: 'Chicken dum biryani', category: 'Mains', price: 460, veg: false, tag: 'Slow cooked', description: 'Fragrant basmati, tender chicken, raita', image: 'photo-1563379091339-03246963d96c' },
  { id: 'dal-khichdi', name: 'Ghee dal khichdi', category: 'Mains', price: 360, veg: true, tag: 'Home in a bowl', description: 'Moong dal, rice, a generous tadka of ghee', image: 'photo-1547592180-85f173990554' },
  { id: 'filter-coffee', name: 'Filter coffee', category: 'Drinks', price: 140, veg: true, tag: 'House blend', description: 'Strong South Indian filter, poured just right', image: 'photo-1517701550927-30cf4ba1dba5' },
  { id: 'mango-lassi', name: 'Mango lassi', category: 'Drinks', price: 190, veg: true, tag: 'Seasonal', description: 'Alphonso mango, thick yoghurt, cardamom', image: 'photo-1570197788417-0e82375c9371' },
  { id: 'nimbu-soda', name: 'Nimbu soda', category: 'Drinks', price: 120, veg: true, tag: 'Bright & bubbly', description: 'Fresh lime, soda, black salt, mint', image: 'photo-1513558161293-cdaf765edfd7' },
  { id: 'gulab-jamun', name: 'Warm gulab jamun', category: 'Sweet things', price: 180, veg: true, tag: 'Made in-house', description: 'Two soft khoya dumplings, rose syrup, pistachio', image: 'photo-1666190092159-36a733acb40b' },
]
export const imageFor = (photo, width = 720) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=82`
