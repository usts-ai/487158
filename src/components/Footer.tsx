import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socials = [
    { label: 'Instagram', href: '#instagram' },
    { label: 'Facebook', href: '#facebook' },
    { label: 'Mailchimp', href: '#newsletter' },
  ];

  const legal = [
    { label: 'Mentions légales', href: '#mentions' },
    { label: 'CGV', href: '#cgv' },
    { label: 'Confidentialité', href: '#privacy' },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(230,0,35,0.18),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Dove Snake
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
                Librairie en ligne sur dove-snake.com — ebooks et livres papier,
                commandes fluides, paiement sécurisé et dialogue permanent avec
                nos lecteurs.
              </p>
            </motion.div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6F00]">
              Explorer
            </p>
            <ul className="space-y-3">
              {['Catalogue', 'Ebooks', 'Livres papier', 'Mon compte'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="group inline-flex items-center text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span className="mr-2 h-px w-0 bg-[#E60023] transition-all duration-300 group-hover:w-4" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6F00]">
              Réseaux
            </p>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="group inline-block text-sm text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-[#E60023]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Dove Snake — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-4">
            {legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs text-white/40 transition-colors hover:text-[#FFC0CB]"
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
