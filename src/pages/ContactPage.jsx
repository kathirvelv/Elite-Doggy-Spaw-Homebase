import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronDown,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Calendar,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BUSINESS, FAQS, IMAGES } from '../data/siteData';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    petBreed: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please include your name, phone number, and a quick message.');
      return;
    }
    setSent(true);
    setForm({ name: '', phone: '', petBreed: '', message: '' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Smithfield, North Carolina"
        title="Visit &amp; Reach Out"
        description="Questions about an anxious pup, coat care, or senior pacing? Call, text, or send a note below — we love getting to know your dog first."
      />

      {/* Contact Cards + Story */}
      <section className="py-12 lg:py-16">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-3">
            <a
              href={BUSINESS.phoneHref}
              className="card-spa flex flex-col p-6 transition-all hover:border-sage-300 hover:shadow-lift"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-50 text-sage-600">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-medium text-ink">Call Directly</h2>
              <p className="mt-1 text-base font-semibold text-sage-700">
                {BUSINESS.phoneDisplay}
              </p>
              <p className="mt-1.5 text-xs text-taupe">
                Best for quick coat or timing questions.
              </p>
            </a>

            <a
              href={BUSINESS.smsHref}
              className="card-spa flex flex-col p-6 transition-all hover:border-sage-300 hover:shadow-lift"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-clay-50 text-clay-600">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-medium text-ink">Text Message</h2>
              <p className="mt-1 text-base font-semibold text-clay-600">
                Send a Quick SMS
              </p>
              <p className="mt-1.5 text-xs text-taupe">
                Prefer booking fast? Use our{' '}
                <span className="font-semibold text-ink">online calendar</span> instead.
              </p>
            </a>

            <div className="card-spa flex flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-oat text-ink">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-medium text-ink">Studio Location</h2>
              <p className="mt-1 text-base font-semibold text-ink">
                {BUSINESS.locationShort}
              </p>
              <p className="mt-1.5 text-xs text-taupe">
                Exact homebase address is shared upon appointment confirmation for safety.
              </p>
            </div>
          </div>

          {/* Story & Form Grid */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Story & Hours */}
            <div className="space-y-6 lg:col-span-5">
              <div className="card-spa overflow-hidden">
                <div className="aspect-[16/10] bg-oat">
                  <img
                    src={IMAGES.seniorComfort}
                    alt="Peaceful senior dog resting inside our Smithfield homebase studio"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-medium text-ink">
                    A Quiet Homebase Sanctuary
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                    Elite Doggy Spaw Homebase was created for pet parents in Smithfield
                    seeking a gentler alternative to loud, crowded grooming chains.
                    By working strictly 1-on-1 and cage-free, every dog receives unhurried
                    patience, soft towels, and calm reassurance.
                  </p>
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-sage-600"
                  >
                    <span>Visit Our Facebook Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="card-spa p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Clock className="h-4 w-4 text-sage-600" />
                  <span>Studio Hours</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {BUSINESS.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between border-b border-sand/70 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="text-taupe">{h.day}</span>
                      <span className="font-semibold text-ink">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Message Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="card-spa p-6 sm:p-8"
              >
                <h2 className="text-2xl font-medium text-ink">Send a Message</h2>
                <p className="mt-1 text-sm text-taupe">
                  Ask about coat pricing, first puppy visits, or special comfort needs.
                </p>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-5 flex items-start gap-3 rounded-2xl border border-sage-200 bg-sage-50 p-4 text-sm text-sage-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                      <div>
                        <p className="font-semibold">Message received (demo preview)!</p>
                        <p className="mt-0.5 text-xs">
                          For immediate help, please call or text{' '}
                          <a href={BUSINESS.phoneHref} className="font-semibold underline">
                            {BUSINESS.phoneDisplay}
                          </a>
                          .
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="label-spa">
                      Your Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="label-spa">
                      Phone Number *
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      placeholder="(919) 555-0128"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="ct-breed" className="label-spa">
                      Pup’s Name &amp; Breed (optional)
                    </label>
                    <input
                      id="ct-breed"
                      type="text"
                      placeholder="e.g. Teddy · Mini Goldendoodle"
                      value={form.petBreed}
                      onChange={(e) => setForm({ ...form, petBreed: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="ct-msg" className="label-spa">
                      How can we help? *
                    </label>
                    <textarea
                      id="ct-msg"
                      rows={4}
                      placeholder="Tell us about your pup, coat condition, or any special comfort needs..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-spa resize-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-sage-600"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Looking to book a date instead?</span>
                  </Link>
                  <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-sand bg-oat/50 py-14 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="section-eyebrow">Helpful Answers</span>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-9 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-sand bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="font-serif text-lg font-medium text-ink">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-sage-600 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-sand/60 px-6 py-4 text-sm leading-relaxed text-taupe">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
