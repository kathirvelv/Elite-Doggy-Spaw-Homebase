import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ShieldCheck,
  Heart,
  Clock,
  Sparkles,
  Phone,
  Star,
  CheckCircle2,
  Upload,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  PACKAGES,
  GALLERY_ITEMS,
  TESTIMONIALS,
} from '../data/siteData';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
};

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linen pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sage-100/65 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-clay-100/55 blur-3xl"
        />

        <div className="container-page relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <span className="section-eyebrow rounded-full border border-sage-200 bg-white/85 px-4 py-1.5 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-clay-500" />
                <span>Smithfield, NC · Boutique Pet Spa</span>
              </span>

              <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                Calm, cage-free{' '}
                <span className="italic text-sage-600">1-on-1 grooming</span> where
                every pup feels at home.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-taupe sm:text-lg">
                Skip the noisy big-box salons and endless scheduling texts. Reserve a
                quiet, unhurried spa session online and upload rabies records ahead of
                drop-off in under two minutes.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/book" className="btn-primary px-7 py-3.5 text-sm sm:text-base">
                  <Calendar className="h-4 w-4" />
                  <span>Book Appointment</span>
                </Link>
                <Link
                  to="/services"
                  className="btn-secondary px-7 py-3.5 text-sm sm:text-base"
                >
                  <span>View Pricing &amp; Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-sand pt-6">
                <div>
                  <p className="font-serif text-xl font-medium text-ink sm:text-2xl">
                    100%
                  </p>
                  <p className="mt-0.5 text-xs text-taupe">Cage-Free Studio</p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium text-ink sm:text-2xl">
                    1-on-1
                  </p>
                  <p className="mt-0.5 text-xs text-taupe">Dedicated Care</p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium text-ink sm:text-2xl">
                    Online
                  </p>
                  <p className="mt-0.5 text-xs text-taupe">Booking &amp; Vaccines</p>
                </div>
              </div>
            </motion.div>

            {/* Hero Photography */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-sand bg-white p-2 shadow-lift">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <img
                    src={IMAGES.heroDog}
                    alt="Calm cream Cavapoo wrapped in a warm oatmeal spa towel at Elite Doggy Spaw Homebase"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating calm badge — carefully aligned inside edge on mobile, offset on desktop */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-sand bg-white/95 p-3.5 shadow-soft backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs sm:justify-start sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">
                    Vaccination Verified Drop-Off
                  </p>
                  <p className="text-[11px] text-taupe">
                    Upload rabies paperwork online before arrival
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* THE HOMEBASE DIFFERENCE */}
      <section className="border-y border-sand bg-oat/50 py-16 lg:py-24">
        <div className="container-page">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">The Homebase Difference</span>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Grooming designed to lower stress — for pups and parents.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
              Built in Smithfield for families who want boutique, personal care paired
              with the ease of instant online scheduling.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Heart,
                title: 'Zero Cages, Zero Loud Banks',
                desc: 'Only one dog is groomed at a time. No frantic barking, no waiting in metal crates, and calm hand-drying instead of harsh box dryers.',
                tone: 'bg-clay-50 text-clay-600',
              },
              {
                icon: Clock,
                title: 'No More Text-Tag Scheduling',
                desc: 'View real-time 1-on-1 availability, choose your pup’s breed size and package, and lock in your spot in minutes — 24/7.',
                tone: 'bg-sage-50 text-sage-600',
              },
              {
                icon: ShieldCheck,
                title: 'Instant Rabies Compliance',
                desc: 'Upload your vet certificate once in our secure-feeling intake portal. We verify expiration dates ahead of drop-off automatically.',
                tone: 'bg-oat text-ink',
              },
            ].map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
                className="card-spa flex flex-col p-7 hover:shadow-lift"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.tone}`}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl font-medium text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGES PREVIEW */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="section-eyebrow">Bath &amp; Haircut Packages</span>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Transparent pricing by breed size.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-taupe sm:text-base">
                Every appointment includes gentle hand-drying, nail care, ear cleaning,
                and unhurried 1-on-1 attention.
              </p>
            </div>
            <Link to="/services" className="btn-secondary shrink-0">
              <span>Full Pricing Matrix</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((pkg, idx) => (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="card-spa flex flex-col overflow-hidden hover:shadow-lift"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-oat">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                  {pkg.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-sage-700 shadow-sm">
                      {pkg.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-medium text-ink">{pkg.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-taupe">
                    {pkg.tagline}
                  </p>
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between border-t border-sand pt-4">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-taupe">
                          Starting at
                        </span>
                        <span className="font-serif text-xl font-medium text-ink">
                          ${pkg.prices.small}
                        </span>
                      </div>
                      <Link
                        to={`/services?package=${pkg.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-sage-50 px-3.5 py-2 text-xs font-semibold text-sage-700 transition-colors hover:bg-sage-500 hover:text-white"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP EFFORTLESS INTAKE FLOW */}
      <section className="border-y border-sand bg-sage-700 py-16 text-white lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-200">
              Effortless Online Intake
            </span>
            <h2 className="mt-3 text-3xl font-medium text-white sm:text-4xl">
              From booking to bliss in three calm steps.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sage-100/90 sm:text-base">
              Built to replace hours of back-and-forth phone coordination while keeping
              every pup vaccination-compliant.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Calendar,
                title: 'Pick Package & Date',
                desc: 'Choose your pup’s weight class, spa package, and preferred 1-on-1 time slot on the live calendar.',
                linkTo: '/book',
                linkLabel: 'Open Calendar',
              },
              {
                step: '02',
                icon: Upload,
                title: 'Upload Rabies Record',
                desc: 'Drop a quick photo or PDF of your vet receipt. Our portal checks expiration dates instantly.',
                linkTo: '/vaccines',
                linkLabel: 'Rabies Portal',
              },
              {
                step: '03',
                icon: CheckCircle2,
                title: 'Relaxed Drop-Off',
                desc: 'Arrive knowing compliance is verified and your dog has the entire sunlit studio to themselves.',
                linkTo: '/contact',
                linkLabel: 'What to Expect',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-clay-200">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-2xl font-medium text-white/35">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sage-100/90">
                  {item.desc}
                </p>
                <Link
                  to={item.linkTo}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold uppercase tracking-[0.12em] text-clay-200 transition-colors hover:text-white"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUP GALLERY TEASER */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="section-eyebrow">Fresh Out of the Spaw</span>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Recent pup transformations.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-taupe sm:text-base">
                Soft trims, silky finishes, and calm, happy smiles from right here in
                Smithfield.
              </p>
            </div>
            <Link to="/gallery" className="btn-secondary shrink-0">
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {GALLERY_ITEMS.slice(2, 6).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <Link
                  to="/gallery"
                  className="group block overflow-hidden rounded-3xl border border-sand bg-white shadow-card transition-all duration-300 hover:shadow-lift"
                >
                  <div className="aspect-square overflow-hidden bg-oat">
                    <img
                      src={item.image}
                      alt={`${item.pupName} — ${item.breed}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-serif text-lg font-medium text-ink">
                      {item.pupName}
                    </p>
                    <p className="text-xs text-taupe">{item.breed}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LOVE / TESTIMONIALS */}
      <section className="border-t border-sand bg-oat/50 py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Smithfield Pet Parents</span>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Trusted by local dogs &amp; their humans.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="card-spa flex flex-col justify-between p-7"
              >
                <div>
                  <div className="flex gap-1 text-clay-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-sand pt-4">
                  <p className="text-sm font-semibold text-ink">{t.owner}</p>
                  <p className="text-xs text-taupe">
                    {t.pup} · {t.neighborhood}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] border border-sand bg-clay-50 px-6 py-12 text-center shadow-soft sm:px-12 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-clay-200/50 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-sage-200/50 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="section-eyebrow">Ready for a Happier Groom?</span>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl lg:text-5xl">
                Reserve your pup’s quiet 1-on-1 spa day.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
                Book online in under two minutes or reach out directly to{' '}
                <strong className="text-ink">{BUSINESS.phoneDisplay}</strong> with any
                special coat or comfort questions.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/book" className="btn-clay w-full justify-center px-8 py-3.5 sm:w-auto">
                  <Calendar className="h-4 w-4" />
                  <span>Book Online Now</span>
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="btn-secondary w-full justify-center px-7 py-3.5 sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-sage-600" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
