import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import BookCard from '../components/BookCard';
import { books, testimonials } from '../data/books';

type Filter = 'tous' | 'ebook' | 'papier';

const steps = [
  {
    num: '01',
    title: 'Créez votre compte',
    desc: 'Inscription rapide pour suivre vos commandes et retrouver vos ebooks.',
  },
  {
    num: '02',
    title: 'Choisissez votre format',
    desc: 'Ebook téléchargeable immédiatement ou livre papier livré chez vous.',
  },
  {
    num: '03',
    title: 'Payez en toute sécurité',
    desc: 'Passerelles PayPal et Stripe pour un règlement fluide et protégé.',
  },
  {
    num: '04',
    title: 'Restez connectés',
    desc: 'Email, Instagram et Facebook pour vos questions et nos promotions.',
  },
];

const HomePage: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('tous');

  const filtered =
    filter === 'tous' ? books : books.filter((b) => b.format === filter);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <Header />
      <Hero />

      <section className="relative border-y border-white/5 bg-[#111] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
          {[
            { label: 'Ebooks & papier', value: '2 formats' },
            { label: 'Paiement sécurisé', value: 'Stripe · PayPal' },
            { label: 'Compte lecteur', value: 'Inscription libre' },
            { label: 'Support réactif', value: 'Email & réseaux' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center sm:text-left"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="catalogue" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#E60023]/10 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E60023]"
              >
                Catalogue
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Sélection du moment
              </motion.h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'tous', label: 'Tous' },
                  { key: 'ebook', label: 'Ebooks' },
                  { key: 'papier', label: 'Papier' },
                ] as const
              ).map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    filter === f.key
                      ? 'bg-[#E60023] text-white shadow-lg shadow-[#E60023]/30'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((book, i) => (
                <motion.div
                  key={book.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <BookCard book={book} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="formats" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&q=80"
            alt="Rayons de livres"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {[
            {
              title: 'Ebooks',
              subtitle: 'Lecture immédiate',
              text: 'Téléchargement instantané après paiement. Lisez partout, sans attendre la livraison.',
              accent: '#FF6F00',
              image:
                'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
            },
            {
              title: 'Livres papier',
              subtitle: 'Objet tangible',
              text: 'Éditions soignées livrées chez vous. Le plaisir du papier, du feuilletage et de la collection.',
              accent: '#E60023',
              image:
                'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.25em]"
                    style={{ color: item.accent }}
                  >
                    {item.subtitle}
                  </p>
                  <h3
                    className="mt-2 text-3xl font-bold sm:text-4xl"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                    {item.text}
                  </p>
                  <a
                    href="#catalogue"
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#FFC0CB]"
                  >
                    Voir la sélection
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="parcours" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#4CAF50]">
              Parcours lecteur
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              De la découverte à la livraison
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#E60023]/40 hover:bg-white/[0.06]"
              >
                <span
                  className="text-4xl font-bold text-[#E60023]/40"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {step.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6F00]/10 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Ce que disent les lecteurs
          </motion.h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 sm:p-8"
              >
                <p className="text-sm leading-relaxed text-white/75">« {t.text} »</p>
                <footer className="mt-6">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-[#FFC0CB]">{t.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="compte" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] bg-[#E60023]"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1400&q=80"
                alt="Livre ouvert"
                className="h-full w-full object-cover opacity-25 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#E60023] via-[#E60023]/90 to-[#FF6F00]/80" />
            </div>

            <div className="relative grid gap-10 px-6 py-14 sm:px-10 md:grid-cols-2 md:items-center md:py-20 lg:px-16">
              <div>
                <h2
                  className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Rejoignez la communauté Dove Snake
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                  Créez votre compte pour commander, suivre vos livraisons et
                  recevoir nos nouveautés par email via Mailchimp.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <a
                  href="#inscription"
                  className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105"
                >
                  Créer un compte
                </a>
                <a
                  href="#newsletter"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/50 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#E60023]"
                >
                  Recevoir les offres
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
