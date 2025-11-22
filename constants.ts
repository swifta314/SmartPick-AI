import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    url: 'https://amazon.com/example-mouse',
    title: 'Logitech MX Master 3S',
    price: '$99.99',
    image: 'https://picsum.photos/400/400?random=1',
    rating: 4.8,
    reviewCount: 1204,
    features: ['8K DPI Sensor', 'Quiet Clicks', 'USB-C Charging']
  },
  {
    id: 'p2',
    url: 'https://amazon.com/example-keyboard',
    title: 'Keychron K2 Mechanical Keyboard',
    price: '$79.99',
    image: 'https://picsum.photos/400/400?random=2',
    rating: 4.6,
    reviewCount: 850,
    features: ['Wireless/Wired', 'Mac/Windows', 'RGB Backlight']
  },
  {
    id: 'p3',
    url: 'https://amazon.com/example-headphones',
    title: 'Sony WH-1000XM5',
    price: '$348.00',
    image: 'https://picsum.photos/400/400?random=3',
    rating: 4.7,
    reviewCount: 3420,
    features: ['Noise Cancelling', '30hr Battery', 'Multipoint Connection']
  }
];

export const TONES = ['Professional', 'Witty', 'Enthusiastic', 'Neutral'];
export const LANGUAGES = ['English (US)', 'English (UK)', 'Spanish', 'French', 'German', 'Portuguese'];
export const FORMATS = ['Top 10 List', 'Versus Mode', 'Single Review'];
