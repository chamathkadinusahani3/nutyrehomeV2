import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  LightbulbIcon,
  XIcon } from
'lucide-react';

// Pop-up opened from a "Featured tyre deals" card's Explore button.
// Styled to match the offers pop-up in PromoCards.jsx. Closes on the
// backdrop, the close button or Escape.
export function TyreCategoryModal({ category, onClose }) {
  useEffect(() => {
    if (!category) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [category, onClose]);

  return (
    <AnimatePresence>
      {category &&
      <motion.div
        key="tyre-category-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tyre-category-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[1000] flex items-center justify-center bg-brand-black/75 p-4 backdrop-blur-sm">

          <motion.div
          key="tyre-category-panel"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(event) => event.stopPropagation()}
          className="promo-modal-scroll max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* Photo header */}
            <div className="relative h-52 shrink-0 overflow-hidden sm:h-60">
              <img
              src={category.image}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent" />
              <button
              onClick={onClose}
              aria-label="Close"
              autoFocus
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-brand-black shadow-lg backdrop-blur transition hover:bg-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">

                <XIcon size={20} />
              </button>
              <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-brand-yellow px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-brand-black shadow-md">
                {category.badge}
              </span>
              <div className="absolute inset-x-6 bottom-5">
                <h3
                id="tyre-category-title"
                className="text-2xl font-extrabold capitalize leading-snug text-white drop-shadow-md sm:text-3xl">

                  {category.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {category.tagline}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                {category.intro}
              </p>

              {/* Best for */}
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-amber-600">
                Best for
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {category.bestFor.map((item) =>
              <li
                key={item}
                className="rounded-full border border-brand-light-gold/60 bg-brand-cream/70 px-3 py-1.5 text-xs font-bold text-brand-black">

                    {item}
                  </li>
              )}
              </ul>

              {/* Why choose */}
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-amber-600">
                Why choose {category.title.toLowerCase()}
              </p>
              <ul className="mt-2 space-y-1">
                {category.highlights.map((item) =>
              <motion.li
                key={item.title}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.15 }}
                className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-cream/70">

                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-yellow/25">
                      <CheckCircle2Icon size={14} className="text-brand-black" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-brand-black">{item.title}</span>
                      <span className="block text-sm leading-6 text-gray-600">{item.text}</span>
                    </span>
                  </motion.li>
              )}
              </ul>

              {/* Tip */}
              <div className="mt-5 flex gap-3 rounded-xl bg-brand-cream/70 p-4">
                <LightbulbIcon size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-brand-black">
                  <span className="font-extrabold">NUTYRE tip: </span>
                  {category.tip}
                </p>
              </div>

              {/* Actions */}
              <a
              href="#find-tyres"
              onClick={onClose}
              className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-brand-black py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition-all duration-300 hover:bg-brand-yellow hover:text-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">

                Find {category.title.toLowerCase()}
                <ArrowRightIcon size={16} />
              </a>
              {category.guide &&
            <Link
              to={`/blog/${category.guide.slug}`}
              onClick={onClose}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 py-3 text-sm font-bold text-brand-black transition hover:border-brand-yellow hover:bg-brand-cream/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">

                  <BookOpenIcon size={16} className="text-amber-600" />
                  Read our guide
                </Link>
            }
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}
