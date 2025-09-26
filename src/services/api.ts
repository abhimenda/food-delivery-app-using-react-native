const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';

export type Restaurant = {
  _id: string;
  name: string;
  image: string;
  rating: number;
  categories: string[];
};

export type MenuItem = {
  _id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export async function fetchRestaurants(params: { q?: string; category?: string } = {}): Promise<Restaurant[]> {
  const url = new URL(BASE_URL + '/api/restaurants');
  if (params.q) url.searchParams.set('q', params.q);
  if (params.category) url.searchParams.set('category', params.category);
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Failed to fetch restaurants');
  return res.json();
}

export async function fetchRestaurant(id: string): Promise<Restaurant> {
  const res = await fetch(`${BASE_URL}/api/restaurants/${id}`);
  if (!res.ok) throw new Error('Failed to fetch restaurant');
  return res.json();
}

export async function fetchMenu(id: string): Promise<MenuItem[]> {
  const res = await fetch(`${BASE_URL}/api/restaurants/${id}/menu`);
  if (!res.ok) throw new Error('Failed to fetch menu');
  return res.json();
}

export async function postOrder(input: {
  items: { menuItemId: string; name: string; price: number; quantity: number }[];
  address: string;
  paymentRef: string;
}) {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error('Failed to place order');
  return res.json();
}


