import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Sparkles,
  ArrowRight,
  Info,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { DOG_SIZES, PACKAGES, ADDONS } from '../data/siteData';

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSize = DOG_SIZES.some((s) => s.id === searchParams.get('size'))
    ? searchParams.get('size')
    : 'medium';
  const highlightedPackage = searchParams.get('package') || '';

  const [selectedSize, setSelectedSize] = useState(initialSize);

  useEffect(() => {
    const paramSize = searchParams.get('size');
    if (paramSize && DOG_SIZES.some((s) => s.id === paramSize)) {
      setSelectedSize(paramSize);
    }
  }, [searchParams]);

  const handleSizeChange = (sizeId) => {
    setSelectedSize(sizeId);
    const next = new URLSearchParams(searchParams);
    next.set('size', sizeId);
    setSearchParams(next, { replace: true });
  };

  const activeSize = DOG_SIZES.find((s) => s.id === selectedSize) || DOG_SIZES[1];

  return (
    <div>
      <PageHeader
        eyebrow="Transparent Pricing Guide"
        title="Bath & Haircut Packages"
        description="Choose your pup's weight group below to preview calm, cage-free 1-on-1 session pricing — no surprise add-ons or rushed assembly-line fees."
      >
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-sand bg-white/90 px-4 py-2 text-xs font-medium text-taupe">
          <ShieldCheck className="h-4 w-4 text-sage-600" />
          <span>Every package includes gentle hand-drying &amp; 1-on-1 studio care</span>
        </div>
      </PageHeader>

      {/* Size Selector Bar */}
      <section className="z-30 border-b border-sand bg-linen/95 py-4 backdrop-blur-md md:sticky md:top-16 lg:top-20">
        <div className="container-page">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sage-600">
                Select Breed Size
              </p>
              <p className="text-sm text-taupe">{activeSize.exampleBreeds}</p>
            </div>

            <div
              role="tablist"
              aria-label="Dog weight size selector"
              className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-sand bg-oat/70 p-1 sm:inline-flex sm:w-auto sm:rounded-full"
            >
              {DOG_SIZES.map((size) => {
                const isSelected = size.id === selectedSize;
                return (
                  <button
                    key={size.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSizeChange(size.id)}
                    className={`relative whitespace-nowrap rounded-xl px-4 py-2 text-center text-xs font-semibold transition-colors sm:rounded-full sm:text-sm ${
                      isSelected ? 'text-white' : 'text-taupe hover:text-ink'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="size-selector-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-sage-500 shadow-sm sm:rounded-full"
                      />
                    )}
                    <span className="relative z-10 flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-1.5">
                      <span>{size.label}</span>
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected ? 'text-sage-100' : 'text-taupe/80'
                        }`}
                      >
                        {size.weightRange}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
            {PACKAGES.map((pkg, idx) => {
              const isHighlighted = highlightedPackage === pkg.id;
              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`card-spa flex flex-col overflow-hidden ${
                    isHighlighted
                      ? 'ring-2 ring-sage-500 ring-offset-2 ring-offset-linen'
                      : 'hover:shadow-lift'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-oat">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    {pkg.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-sage-700 shadow-sm backdrop-blur-sm">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-medium text-ink">{pkg.name}</h2>
                        <p className="mt-1 text-sm text-taupe">{pkg.tagline}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-serif text-3xl font-medium text-ink">
                          ${pkg.prices[selectedSize]}
                        </p>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-taupe">
                          {activeSize.label} ({activeSize.weightRange})
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-oat px-3 py-1 text-xs font-medium text-taupe">
                      <Clock className="h-3.5 w-3.5 text-sage-600" />
                      <span>Est. {pkg.duration}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-taupe">
                      {pkg.description}
                    </p>

                    <ul className="mt-5 grid gap-2 border-t border-sand pt-5 sm:grid-cols-2">
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs text-taupe">
                        All sizes: ${pkg.prices.small}–${pkg.prices.xl}
                      </span>
                      <Link
                        to={`/book?package=${pkg.id}&size=${selectedSize}`}
                        className="btn-primary w-full justify-center sm:w-auto"
                      >
                        <span>Book {pkg.name.split(' ')[0]}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Size Matrix */}
      <section className="border-y border-sand bg-oat/50 py-14 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Quick Comparison</span>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Breed Size Pricing Matrix
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
              Side-by-side starting rates for every coat and weight group. Final quote is
              confirmed at drop-off based on coat thickness and temperament.
            </p>
          </div>

          <p className="mt-6 text-center text-xs font-medium text-taupe md:hidden">
            Swipe sideways to compare all 4 breed sizes →
          </p>
          <div className="mt-3 overflow-hidden rounded-3xl border border-sand bg-white shadow-card md:mt-10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-sand bg-linen/80 text-xs font-semibold uppercase tracking-[0.1em] text-taupe">
                    <th className="px-6 py-4">Package</th>
                    {DOG_SIZES.map((s) => (
                      <th
                        key={s.id}
                        className={`px-5 py-4 text-center ${
                          s.id === selectedSize ? 'bg-sage-50 text-sage-700' : ''
                        }`}
                      >
                        <div>{s.label}</div>
                        <div className="mt-0.5 font-normal normal-case tracking-normal text-taupe">
                          {s.weightRange}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand text-sm">
                  {PACKAGES.map((pkg) => (
                    <tr key={pkg.id} className="transition-colors hover:bg-linen/50">
                      <td className="px-6 py-4">
                        <p className="font-serif text-base font-medium text-ink">
                          {pkg.name}
                        </p>
                        <p className="text-xs text-taupe">{pkg.duration}</p>
                      </td>
                      {DOG_SIZES.map((s) => (
                        <td
                          key={s.id}
                          className={`px-5 py-4 text-center font-semibold ${
                            s.id === selectedSize
                              ? 'bg-sage-50/70 text-sage-700'
                              : 'text-ink'
                          }`}
                        >
                          ${pkg.prices[s.id]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* À La Carte Add-Ons */}
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                Tailored Upgrades
              </span>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                À La Carte Spa Add-Ons
              </h2>
              <p className="mt-2.5 text-sm text-taupe sm:text-base">
                Add soothing finishing touches directly during online booking.
              </p>
            </div>
            <Link to={`/book?size=${selectedSize}`} className="btn-secondary">
              <span>Customize in Booking</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="card-spa flex flex-col justify-between p-6 hover:border-sage-200 hover:shadow-soft"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {addon.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-sage-50 px-3 py-1 text-sm font-semibold text-sage-700">
                      +${addon.price}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                    {addon.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-taupe">
                  <Clock className="h-3.5 w-3.5 text-clay-500" />
                  <span>{addon.duration}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Coat & Care Notice */}
          <div className="mt-10 grid gap-5 rounded-3xl border border-sand bg-clay-50/70 p-6 sm:p-8 lg:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-clay-600 shadow-sm">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-ink">
                  Coat Condition &amp; De-Matting Policy
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-taupe">
                  Comfort always comes before vanity. Heavily tangled or double-coated
                  breeds may require an extra $15–$30 gentle brush-out, or a humane reset
                  trim if de-matting would cause skin discomfort.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-sage-600 shadow-sm">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-ink">
                  Rabies Record Required Prior to Drop-Off
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-taupe">
                  To keep every Smithfield pup safe in our homebase studio, please upload a
                  current rabies vaccination certificate online before your first visit.{' '}
                  <Link
                    to="/vaccines"
                    className="font-semibold text-sage-700 underline decoration-sage-300 underline-offset-2 hover:text-sage-600"
                  >
                    Open Rabies Portal →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
