import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, MessageCircle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-oat/70 text-ink">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <Logo size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">
              Calm, cage-free 1-on-1 pet grooming studio in Smithfield, NC. Thoughtfully
              paced sessions designed for happy, low-stress pups — with effortless online
              booking and rabies compliance upload.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1.5 text-xs font-medium text-sage-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>100% Cage-Free · Vaccination Verified</span>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services & Pricing' },
                { to: '/gallery', label: 'Pup Gallery' },
                { to: '/book', label: 'Book Online' },
                { to: '/vaccines', label: 'Rabies Portal' },
                { to: '/contact', label: 'Contact & FAQ' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-taupe transition-colors hover:text-sage-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              Signature Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/services?package=spa-bath', label: 'Signature Spa Bath' },
                { to: '/services?package=full-groom', label: 'Full Groom & Style' },
                { to: '/services?package=puppy-first', label: "Puppy's First Spaw" },
                { to: '/services?package=senior-comfort', label: 'Senior Comfort Groom' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-taupe transition-colors hover:text-sage-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Reach Out */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              Visit & Reach Out
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-taupe">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                <span>{BUSINESS.locationFull}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-ink transition-colors hover:text-sage-600"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                <a
                  href={BUSINESS.smsHref}
                  className="transition-colors hover:text-sage-600"
                >
                  Direct text available
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                <span>Tue – Sat: 8:30 AM – 5:30 PM</span>
              </li>
            </ul>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 transition-colors hover:text-sage-600"
            >
              <span>Follow on Facebook</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sand pt-6 text-xs text-taupe sm:flex-row">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Personalized, cage-free grooming in Smithfield, North Carolina.</p>
        </div>
      </div>
    </footer>
  );
}
