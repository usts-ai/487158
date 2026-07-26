import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-black"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&q=80"
          alt="Bibliothèque illuminée"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-[#E60023]/20" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF6F00] sm:text-sm"
        >
          dove-snake.com
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Dove
          <span className="block text-[#E60023]">Snake</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Ebooks instantanés et livres papier soigneusement sélectionnés.
          Une librairie WooCommerce élégante, pensée pour commander et échanger
          en toute simplicité.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#catalogue"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#E60023] px-8 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="absolute inset-0 translate-y-full bg-[#FF6F00] transition-transform duration-500 group-hover:translate-y-0" />
            <span className="relative">Découvrir les ouvrages</span>
          </a>
          <a
            href="#formats"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#FFC0CB] hover:bg-white/10"
          >
            Ebooks & papier
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-white/40"
        >
          <span className="hidden h-px w-12 bg-white/30 sm:block" />
          <span>Faire défiler</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
