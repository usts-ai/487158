export type BookFormat = 'ebook' | 'papier';

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  format: BookFormat;
  category: string;
  image: string;
  badge?: string;
}

export const books: Book[] = [
  {
    id: 1,
    title: 'Murmures de la Serpentine',
    author: 'Élise Moreau',
    price: 18.9,
    format: 'papier',
    category: 'Roman',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    badge: 'Best-seller',
  },
  {
    id: 2,
    title: 'L’envol de la Colombe',
    author: 'Marc Fontaine',
    price: 9.99,
    format: 'ebook',
    category: 'Poésie',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80',
    badge: 'Nouveau',
  },
  {
    id: 3,
    title: 'Pages interdites',
    author: 'Sofia Belkacem',
    price: 22.5,
    format: 'papier',
    category: 'Thriller',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80',
  },
  {
    id: 4,
    title: 'Code & Contes',
    author: 'Julien Arnaud',
    price: 12.0,
    format: 'ebook',
    category: 'Essai',
    image: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=600&q=80',
    badge: 'Promo',
  },
  {
    id: 5,
    title: 'La nuit des lecteurs',
    author: 'Camille Roux',
    price: 16.4,
    format: 'papier',
    category: 'Fantasy',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80',
  },
  {
    id: 6,
    title: 'Échos numériques',
    author: 'Nora Petit',
    price: 7.5,
    format: 'ebook',
    category: 'Science-fiction',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&q=80',
    badge: 'Ebook',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Claire D.',
    role: 'Lectrice passionnée',
    text: 'Une boutique fluide, des ebooks instantanés et des livres papier impeccables. Dove Snake a transformé ma façon de lire.',
  },
  {
    id: 2,
    name: 'Thomas L.',
    role: 'Abonné premium',
    text: 'Commande en deux clics, suivi clair, et une équipe réactive. Exactement ce que j’attendais d’une librairie en ligne.',
  },
  {
    id: 3,
    name: 'Amira K.',
    role: 'Auteure indépendante',
    text: 'Le catalogue mixe papier et numérique avec élégance. L’expérience visuelle est aussi belle que les ouvrages.',
  },
];
