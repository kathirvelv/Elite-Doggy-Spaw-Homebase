import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedItem]);

  return (
    <div>
      <PageHeader
        eyebrow="Client Pup Lookbook"
        title="Transformations &amp; Studio Portraits"
        description="Fresh coats, gentle puppy introductions, and relaxed senior grooms from our calm, cage-free Smithfield homebase studio."
      />

      <section className="py-12 lg:py-16">
        <div className="container-page">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-sand bg-white text-taupe hover:border-sage-300 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-sage-500 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Uniform Editorial Portrait Grid */}
          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="card-spa group flex flex-col overflow-hidden hover:shadow-lift"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="relative aspect-square w-full overflow-hidden bg-oat text-left focus-visible:outline-none"
                    aria-label={`View ${item.pupName} grooming notes`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.pupName} — ${item.breed}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-sage-700 shadow-sm">
                      {item.category}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                        <span>View Grooming Notes</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-serif text-xl font-medium text-ink">
                          {item.pupName}
                        </h2>
                        <p className="text-xs text-taupe">{item.breed}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-oat px-2.5 py-0.5 text-[11px] font-medium text-taupe">
                        {item.size}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-taupe">
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-sage-700 transition-colors hover:text-sage-600"
                    >
                      <span>See Package Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA Strip */}
          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl border border-sand bg-oat/70 p-7 text-center sm:flex-row sm:text-left">
            <div>
              <p className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                Picture-Perfect Finishes
              </p>
              <h3 className="mt-1.5 text-2xl font-medium text-ink">
                Ready for your pup’s portrait session?
              </h3>
              <p className="mt-1 text-sm text-taupe">
                Every full groom ends with a gentle photo update before pickup.
              </p>
            </div>
            <Link to="/book" className="btn-primary shrink-0">
              <Calendar className="h-4 w-4" />
              <span>Book a Spa Day</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.pupName} transformation details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] border border-sand bg-linen shadow-lift md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-white/95 text-ink shadow-sm transition-colors hover:bg-oat"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-square bg-oat md:aspect-auto">
                <img
                  src={selectedItem.image}
                  alt={`${selectedItem.pupName} — ${selectedItem.breed}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-700">
                    {selectedItem.category}
                  </span>
                  <h2 className="mt-3 text-3xl font-medium text-ink">
                    {selectedItem.pupName}
                  </h2>
                  <p className="text-sm font-medium text-taupe">
                    {selectedItem.breed} · {selectedItem.size}
                  </p>

                  <div className="mt-5 space-y-2 border-y border-sand py-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-taupe">Package</span>
                      <span className="font-semibold text-ink">
                        {selectedItem.packageName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-taupe">
                        <Clock className="h-3.5 w-3.5 text-sage-600" />
                        Session Time
                      </span>
                      <span className="font-semibold text-ink">
                        {selectedItem.duration}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink/90">
                    {selectedItem.notes}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-2.5">
                  <Link
                    to={`/book?package=${selectedItem.packageId}&size=${selectedItem.size.toLowerCase()}`}
                    onClick={() => setSelectedItem(null)}
                    className="btn-primary w-full justify-center"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book This Look</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="btn-secondary w-full justify-center"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
