import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book } from '../data/books';

interface BookCardProps {
  book: Book;
  index: number;
}

const BookCard: React.FC<BookCardProps> = ({ book, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#1a1a1a]">
        <motion.img
          src={book.image}
          alt={book.title}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

        {book.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${
              book.badge === 'Promo'
                ? 'bg-[#FF6F00]'
                : book.badge === 'Nouveau'
                ? 'bg-[#4CAF50]'
                : 'bg-[#E60023]'
            }`}
          >
            {book.badge}
          </span>
        )}

        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
          {book.format === 'ebook' ? 'Ebook' : 'Papier'}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#FFC0CB]">
            {book.category}
          </p>
          <h3
            className="mt-1 text-lg font-bold leading-tight text-white sm:text-xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-white/60">{book.author}</p>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-lg font-semibold text-white">
              {book.price.toFixed(2).replace('.', ',')} €
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black transition-colors duration-300 hover:bg-[#E60023] hover:text-white"
            >
              Ajouter
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default BookCard;
