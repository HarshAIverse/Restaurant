// Swap this module for an API adapter when the FastAPI service is ready.
export const categories = ['All', 'Small plates', 'Mains', 'Drinks', 'Sweet things']
export const dishes = [
  { id: 'samosa', name: 'Samosa chaat', category: 'Small plates', price: 220, veg: true, tag: 'Café favourite', description: 'Crisp samosa, whipped yoghurt, tamarind & mint', image: 'photo-1601050690597-df0568f70950' },
  { id: 'paneer-tikka', name: 'Paneer tikka', category: 'Small plates', price: 290, veg: true, tag: 'Smoky & soft', description: 'Charred cottage cheese, green chutney, lime', image: 'photo-1567188040759-fb8a883dc6d8' },
  { id: 'corn-chaat', name: 'Masala corn ribs', category: 'Small plates', price: 240, veg: true, tag: 'A little zing', description: 'Sweet corn, chilli butter, chaat masala', image: 'photo-1551754655-cd27e38d2076' },
  { id: 'chicken-tikka', name: 'Chicken tikka', category: 'Small plates', price: 340, veg: false, tag: 'Clay-oven roasted', description: 'Yoghurt-marinated chicken, smoked tomato chutney', image: 'photo-1599487488170-d11ec9c172f0' },
  { id: 'thali', name: 'The Maati thali', category: 'Mains', price: 480, veg: true, tag: 'A little bit of everything', description: 'Daily dal, seasonal sabzi, rice, roti & pickle', image: 'photo-1546833999-b9f581a1996d' },
  { id: 'butter-paneer', name: 'Butter paneer bowl', category: 'Mains', price: 420, veg: true, tag: 'Comfort, sorted', description: 'Silky tomato gravy, paneer, basmati rice', image: 'photo-1631452180519-c014fe946bc7' },
  { id: 'chicken-biryani', name: 'Chicken dum biryani', category: 'Mains', price: 460, veg: false, tag: 'Slow cooked', description: 'Fragrant basmati, tender chicken, raita', image: 'photo-1565557623262-b51c2513a641' },
  { id: 'dal-khichdi', name: 'Ghee dal khichdi', category: 'Mains', price: 360, veg: true, tag: 'Home in a bowl', description: 'Moong dal, rice, a generous tadka of ghee', image: 'photo-1547592180-85f173990554' },
  { id: 'filter-coffee', name: 'Filter coffee', category: 'Drinks', price: 140, veg: true, tag: 'House blend', description: 'Strong South Indian filter, poured just right', image: 'photo-1517701550927-30cf4ba1dba5' },
  { id: 'mango-lassi', name: 'Mango lassi', category: 'Drinks', price: 190, veg: true, tag: 'Seasonal', description: 'Alphonso mango, thick yoghurt, cardamom', image: 'photo-1655476148304-1d1214683af4' },
  { id: 'nimbu-soda', name: 'Nimbu soda', category: 'Drinks', price: 120, veg: true, tag: 'Bright & bubbly', description: 'Fresh lime, soda, black salt, mint', image: 'photo-1691382075965-3bc7a6db6e3a' },
  { id: 'gulab-jamun', name: 'Warm gulab jamun', category: 'Sweet things', price: 180, veg: true, tag: 'Made in-house', description: 'Two soft khoya dumplings, rose syrup, pistachio', image: 'photo-1681476747916-8a8fc7e2001e' },
  { id: 'pav-bhaji', name: 'Mumbai pav bhaji', category: 'Mains', price: 260, veg: true, tag: 'Mumbai street classic', description: 'Buttery toasted pav with slow-cooked spiced vegetables', image: 'photo-1606491956689-2ea866880c84' },
  { id: 'garlic-naan', name: 'Garlic naan', category: 'Mains', price: 130, veg: true, tag: 'Fresh from the tandoor', description: 'Soft naan with garlic, coriander & butter', image: 'photo-1794336515860-c3584f85ded7' },
  { id: 'masala-chai', name: 'Masala chai', category: 'Drinks', price: 110, veg: true, tag: 'House brewed', description: 'Black tea simmered with milk and warming spices', image: 'photo-1571934811356-5cc061b6821f' },
]
export const imageFor = (photo, width = 720) => photo.startsWith('http') ? photo : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=82`
export const paymentConfig = { vpa: 'maaticafe@upi', payeeName: 'Maati Cafe', demo: true }

export const sampleTables = [
  { number: 1, seats: 2, status: 'available' },
  { number: 2, seats: 4, status: 'booked' },
  { number: 3, seats: 2, status: 'booked' },
  { number: 4, seats: 4, status: 'available' },
  { number: 5, seats: 4, status: 'booked' },
  { number: 6, seats: 2, status: 'available' },
  { number: 7, seats: 6, status: 'available' },
  { number: 8, seats: 4, status: 'booked' },
  { number: 9, seats: 2, status: 'available' },
  { number: 10, seats: 4, status: 'available' },
  { number: 11, seats: 6, status: 'available' },
  { number: 12, seats: 2, status: 'available' },
]

// Demo service data for the staff dashboards; replace alongside dishes with the API adapter.
export const sampleOrders = [
  { id: 'MT-2841', table: 5, status: 'Preparing', time: '3 min ago', items: [{ dishId: 'paneer-tikka', quantity: 1 }, { dishId: 'filter-coffee', quantity: 2 }] },
  { id: 'MT-2840', table: 2, status: 'Accepted', time: '6 min ago', items: [{ dishId: 'thali', quantity: 1 }, { dishId: 'mango-lassi', quantity: 1 }] },
  { id: 'MT-2839', table: 8, status: 'Ready', time: '9 min ago', items: [{ dishId: 'chicken-biryani', quantity: 1 }, { dishId: 'nimbu-soda', quantity: 2 }] },
  { id: 'MT-2838', table: 3, status: 'Preparing', time: '11 min ago', items: [{ dishId: 'samosa', quantity: 2 }, { dishId: 'gulab-jamun', quantity: 1 }] },
]
export const sampleWaiterCalls = [
  { id: 'CALL-05', table: 5, request: 'Extra chutney', time: 'Just now', status: 'Waiting' },
  { id: 'CALL-08', table: 8, request: 'Ready to serve', time: '2 min ago', status: 'Waiting' },
  { id: 'CALL-02', table: 2, request: 'Water refill', time: '5 min ago', status: 'Helping' },
]
