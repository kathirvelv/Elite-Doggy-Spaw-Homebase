import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar as CalendarIcon,
  Clock,
  ShieldCheck,
  Upload,
  CheckCircle2,
  Trash2,
  ArrowRight,
  Printer,
  Sparkles,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  DOG_SIZES,
  PACKAGES,
  ADDONS,
  TIME_SLOTS,
  BUSINESS,
} from '../data/siteData';
import {
  getSavedBookings,
  saveBooking,
  deleteBooking,
  generateRefCode,
  getSavedVaccines,
} from '../utils/storage';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return 'Not selected';
  const dt = new Date(`${dateStr}T00:00:00`);
  return dt.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function getNextAvailableDate() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();

  const initialPkg = PACKAGES.some((p) => p.id === searchParams.get('package'))
    ? searchParams.get('package')
    : 'full-groom';
  const initialSize = DOG_SIZES.some((s) => s.id === searchParams.get('size'))
    ? searchParams.get('size')
    : 'medium';

  const defaultDate = useMemo(() => getNextAvailableDate(), []);
  const [viewMonth, setViewMonth] = useState(
    new Date(defaultDate.getFullYear(), defaultDate.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(toDateKey(defaultDate));
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [selectedPkgId, setSelectedPkgId] = useState(initialPkg);
  const [selectedSizeId, setSelectedSizeId] = useState(initialSize);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);

  const [details, setDetails] = useState({
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    breed: '',
    age: '',
    notes: '',
    vaccineOption: 'portal-later',
    vaccineFileName: '',
  });
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [savedBookings, setSavedBookings] = useState([]);
  const [savedVaccines, setSavedVaccines] = useState([]);

  useEffect(() => {
    setSavedBookings(getSavedBookings());
    setSavedVaccines(getSavedVaccines());
  }, []);

  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const activeSize = DOG_SIZES.find((s) => s.id === selectedSizeId) || DOG_SIZES[1];

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const estimatedTotal = activePkg.prices[selectedSizeId] + addonsTotal;

  // Calendar grid generation
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDayIdx; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dt = new Date(year, month, day);
      dt.setHours(0, 0, 0, 0);
      const isClosed = dt.getDay() === 0 || dt.getDay() === 1; // Sun/Mon rest days
      const isPast = dt < today;
      const key = toDateKey(dt);
      cells.push({
        day,
        date: dt,
        key,
        disabled: isClosed || isPast,
        isClosed,
      });
    }
    return cells;
  }, [viewMonth, today]);

  // Deterministically show 1 realistic "held" slot on busy-looking dates for authenticity
  const getUnavailableSlots = (dateKey) => {
    const sum = dateKey.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const bookedForDate = savedBookings
      .filter((b) => b.date === dateKey)
      .map((b) => b.time);
    const held = sum % 3 === 0 ? [TIME_SLOTS[1]] : sum % 4 === 0 ? [TIME_SLOTS[2]] : [];
    return new Set([...held, ...bookedForDate]);
  };

  const unavailableSlots = getUnavailableSlots(selectedDate);

  const toggleAddon = (id) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth());

  const handleConfirm = (e) => {
    e.preventDefault();
    setFormError('');

    if (!selectedDate || !selectedTime || unavailableSlots.has(selectedTime)) {
      setFormError('Please select an available date and time slot on the calendar.');
      return;
    }
    if (!details.ownerName.trim() || !details.phone.trim() || !details.petName.trim()) {
      setFormError('Please fill in your name, phone number, and your pup’s name.');
      return;
    }

    const booking = {
      id: generateRefCode('EDS'),
      date: selectedDate,
      time: selectedTime,
      packageId: activePkg.id,
      packageName: activePkg.name,
      sizeLabel: `${activeSize.label} (${activeSize.weightRange})`,
      addons: selectedAddonIds
        .map((id) => ADDONS.find((a) => a.id === id)?.name)
        .filter(Boolean),
      total: estimatedTotal,
      ownerName: details.ownerName.trim(),
      phone: details.phone.trim(),
      email: details.email.trim(),
      petName: details.petName.trim(),
      breed: details.breed.trim() || 'Not specified',
      age: details.age.trim(),
      notes: details.notes.trim(),
      vaccineStatus:
        details.vaccineOption === 'on-file'
          ? 'Already uploaded in portal'
          : details.vaccineOption === 'attach-now' && details.vaccineFileName
            ? `Attached: ${details.vaccineFileName}`
            : 'To upload prior to drop-off',
      createdAt: new Date().toISOString(),
    };

    const next = saveBooking(booking);
    setSavedBookings(next);
    setConfirmation(booking);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Online Scheduling"
        title="Book a 1-on-1 Spa Session"
        description="Reserve your preferred date and time directly — no phone tag, no text delays. Confirmation details are generated instantly below."
      />

      <section className="py-12 lg:py-16">
        <div className="container-page">
          <AnimatePresence mode="wait">
            {confirmation ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mx-auto max-w-2xl"
              >
                <div className="card-spa p-7 text-center sm:p-10">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-50 text-sage-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-oat px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-taupe">
                    Confirmation #{confirmation.id}
                  </span>
                  <h2 className="mt-3 text-3xl font-medium text-ink">
                    {confirmation.petName}’s spa day is reserved!
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                    We saved this demo booking locally in your browser. For a live studio
                    session in Smithfield, NC, call or text{' '}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-ink underline decoration-sand underline-offset-2"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="mt-7 rounded-2xl border border-sand bg-linen/70 p-5 text-left text-sm">
                    <dl className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          Date &amp; Time
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">
                          {formatDisplayDate(confirmation.date)}
                        </dd>
                        <dd className="text-xs text-sage-700">{confirmation.time}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          Package &amp; Size
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">
                          {confirmation.packageName}
                        </dd>
                        <dd className="text-xs text-taupe">{confirmation.sizeLabel}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          Pup &amp; Owner
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">
                          {confirmation.petName} ({confirmation.breed})
                        </dd>
                        <dd className="text-xs text-taupe">
                          {confirmation.ownerName} · {confirmation.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          Estimated Total
                        </dt>
                        <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">
                          ${confirmation.total}
                        </dd>
                      </div>
                    </dl>

                    {confirmation.addons.length > 0 && (
                      <div className="mt-4 border-t border-sand pt-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          Add-Ons
                        </p>
                        <p className="mt-1 text-xs text-ink">
                          {confirmation.addons.join(' · ')}
                        </p>
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2 border-t border-sand pt-3 text-xs text-taupe">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-sage-600" />
                      <span>Rabies Record: {confirmation.vaccineStatus}</span>
                    </div>
                  </div>

                  <div className="no-print mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link to="/vaccines" className="btn-primary">
                      <Upload className="h-4 w-4" />
                      <span>Upload Rabies Record</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-secondary"
                    >
                      <Printer className="h-4 w-4" />
                      <span>Print Summary</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="btn-secondary"
                    >
                      <span>Book Another Pup</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleConfirm}
                noValidate
                className="grid items-start gap-8 lg:grid-cols-12"
              >
                {/* Left Column: Steps 1, 2, 3 */}
                <div className="space-y-7 lg:col-span-8">
                  {/* Step 1: Package & Size */}
                  <div className="card-spa p-6 sm:p-8">
                    <div className="flex items-center gap-3 border-b border-sand pb-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 text-xs font-bold text-white">
                        1
                      </span>
                      <div>
                        <h2 className="text-xl font-medium text-ink">
                          Choose Package &amp; Breed Size
                        </h2>
                        <p className="text-xs text-taupe">
                          Prices adjust automatically based on your dog’s weight group.
                        </p>
                      </div>
                    </div>

                    {/* Size pills */}
                    <div className="mt-5">
                      <p className="label-spa">Dog Size</p>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {DOG_SIZES.map((s) => {
                          const active = s.id === selectedSizeId;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setSelectedSizeId(s.id)}
                              className={`rounded-2xl border px-3 py-3 text-center transition-all ${
                                active
                                  ? 'border-sage-500 bg-sage-50 text-sage-700 ring-1 ring-sage-500'
                                  : 'border-sand bg-linen/60 text-ink hover:border-sage-300 hover:bg-white'
                              }`}
                            >
                              <span className="block text-sm font-semibold">{s.label}</span>
                              <span className="mt-0.5 block text-[11px] text-taupe">
                                {s.weightRange}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Package cards */}
                    <div className="mt-5">
                      <p className="label-spa">Spa Package</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {PACKAGES.map((pkg) => {
                          const active = pkg.id === selectedPkgId;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => setSelectedPkgId(pkg.id)}
                              className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                                active
                                  ? 'border-sage-500 bg-sage-50 ring-1 ring-sage-500'
                                  : 'border-sand bg-linen/60 hover:border-sage-300 hover:bg-white'
                              }`}
                            >
                              <div className="flex w-full items-start justify-between gap-3">
                                <span className="font-serif text-lg font-medium text-ink">
                                  {pkg.name}
                                </span>
                                <span className="shrink-0 font-semibold text-sage-700">
                                  ${pkg.prices[selectedSizeId]}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-taupe">{pkg.tagline}</p>
                              <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-taupe">
                                <Clock className="h-3 w-3 text-sage-600" />
                                {pkg.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Add-ons */}
                    <div className="mt-6">
                      <p className="label-spa">Optional Spa Add-Ons</p>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {ADDONS.map((addon) => {
                          const checked = selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-all ${
                                checked
                                  ? 'border-clay-400 bg-clay-50 text-ink'
                                  : 'border-sand bg-white text-ink hover:border-sage-200'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                    checked
                                      ? 'border-clay-500 bg-clay-500 text-white'
                                      : 'border-sand bg-linen'
                                  }`}
                                >
                                  {checked && <Check className="h-3.5 w-3.5" />}
                                </span>
                                <span className="font-medium">{addon.name}</span>
                              </div>
                              <span className="shrink-0 text-xs font-semibold text-taupe">
                                +${addon.price}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Interactive Calendar & Time */}
                  <div className="card-spa p-6 sm:p-8">
                    <div className="flex items-center gap-3 border-b border-sand pb-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 text-xs font-bold text-white">
                        2
                      </span>
                      <div>
                        <h2 className="text-xl font-medium text-ink">
                          Select Date &amp; Time Slot
                        </h2>
                        <p className="text-xs text-taupe">
                          Open Tuesday – Saturday · Closed Sundays &amp; Mondays.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-7 md:grid-cols-12">
                      {/* Calendar */}
                      <div className="md:col-span-7">
                        <div className="flex items-center justify-between">
                          <h3 className="font-serif text-lg font-medium text-ink">
                            {MONTH_NAMES[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                          </h3>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={!canGoPrevMonth}
                              onClick={() =>
                                setViewMonth(
                                  new Date(
                                    viewMonth.getFullYear(),
                                    viewMonth.getMonth() - 1,
                                    1
                                  )
                                )
                              }
                              aria-label="Previous month"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-sand bg-white text-ink transition-colors hover:bg-oat disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setViewMonth(
                                  new Date(
                                    viewMonth.getFullYear(),
                                    viewMonth.getMonth() + 1,
                                    1
                                  )
                                )
                              }
                              aria-label="Next month"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-sand bg-white text-ink transition-colors hover:bg-oat"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-taupe">
                          {WEEKDAYS.map((wd) => (
                            <div key={wd} className="py-1">
                              {wd}
                            </div>
                          ))}
                        </div>

                        <div className="mt-1 grid grid-cols-7 gap-1">
                          {calendarDays.map((cell, i) => {
                            if (!cell) {
                              return <div key={`empty-${i}`} className="aspect-square" />;
                            }
                            const isSelected = cell.key === selectedDate;
                            return (
                              <button
                                key={cell.key}
                                type="button"
                                disabled={cell.disabled}
                                onClick={() => {
                                  setSelectedDate(cell.key);
                                  const nextUnavail = getUnavailableSlots(cell.key);
                                  if (nextUnavail.has(selectedTime)) {
                                    const firstOpen = TIME_SLOTS.find(
                                      (slot) => !nextUnavail.has(slot)
                                    );
                                    setSelectedTime(firstOpen || '');
                                  }
                                }}
                                aria-label={formatDisplayDate(cell.key)}
                                aria-pressed={isSelected}
                                className={`flex aspect-square items-center justify-center rounded-xl text-sm font-medium transition-all ${
                                  isSelected
                                    ? 'bg-sage-500 font-semibold text-white shadow-sm'
                                    : cell.disabled
                                      ? 'cursor-not-allowed text-taupe/35'
                                      : 'text-ink hover:bg-sage-50 hover:text-sage-700'
                                }`}
                              >
                                {cell.day}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slots */}
                      <div className="md:col-span-5">
                        <p className="label-spa">Available 1-on-1 Times</p>
                        <p className="mb-3 text-xs text-taupe">
                          {formatDisplayDate(selectedDate)}
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-1">
                          {TIME_SLOTS.map((slot) => {
                            const taken = unavailableSlots.has(slot);
                            const isSelected = slot === selectedTime && !taken;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={taken}
                                onClick={() => setSelectedTime(slot)}
                                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
                                  isSelected
                                    ? 'border-sage-500 bg-sage-500 text-white shadow-sm'
                                    : taken
                                      ? 'cursor-not-allowed border-sand/70 bg-oat/50 text-taupe/50 line-through'
                                      : 'border-sand bg-white text-ink hover:border-sage-300 hover:bg-sage-50'
                                }`}
                              >
                                <span>{slot}</span>
                                <span
                                  className={`text-[11px] ${
                                    isSelected
                                      ? 'text-sage-100'
                                      : taken
                                        ? 'no-underline text-taupe/60'
                                        : 'text-sage-600'
                                  }`}
                                >
                                  {taken ? 'Booked' : 'Open'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Pup & Parent Details */}
                  <div className="card-spa p-6 sm:p-8">
                    <div className="flex items-center gap-3 border-b border-sand pb-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 text-xs font-bold text-white">
                        3
                      </span>
                      <div>
                        <h2 className="text-xl font-medium text-ink">
                          Pup &amp; Owner Details
                        </h2>
                        <p className="text-xs text-taupe">
                          Share comfort notes so your dog’s session feels tailored from minute one.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="bk-owner" className="label-spa">
                          Your Full Name *
                        </label>
                        <input
                          id="bk-owner"
                          type="text"
                          placeholder="e.g. Jordan Miller"
                          value={details.ownerName}
                          onChange={(e) =>
                            setDetails({ ...details, ownerName: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-phone" className="label-spa">
                          Mobile Number *
                        </label>
                        <input
                          id="bk-phone"
                          type="tel"
                          placeholder="(919) 555-0194"
                          value={details.phone}
                          onChange={(e) =>
                            setDetails({ ...details, phone: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-email" className="label-spa">
                          Email (optional)
                        </label>
                        <input
                          id="bk-email"
                          type="email"
                          placeholder="you@example.com"
                          value={details.email}
                          onChange={(e) =>
                            setDetails({ ...details, email: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-pet" className="label-spa">
                          Pup’s Name *
                        </label>
                        <input
                          id="bk-pet"
                          type="text"
                          placeholder="e.g. Maple"
                          value={details.petName}
                          onChange={(e) =>
                            setDetails({ ...details, petName: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-breed" className="label-spa">
                          Breed
                        </label>
                        <input
                          id="bk-breed"
                          type="text"
                          placeholder="e.g. Cavapoo"
                          value={details.breed}
                          onChange={(e) =>
                            setDetails({ ...details, breed: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div>
                        <label htmlFor="bk-age" className="label-spa">
                          Age
                        </label>
                        <input
                          id="bk-age"
                          type="text"
                          placeholder="e.g. 3 years"
                          value={details.age}
                          onChange={(e) =>
                            setDetails({ ...details, age: e.target.value })
                          }
                          className="input-spa"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="bk-notes" className="label-spa">
                          Temperament, Sensitivities or Haircut Notes
                        </label>
                        <textarea
                          id="bk-notes"
                          rows={3}
                          placeholder="Nervous around dryers, allergies, favorite trim length, senior joint care..."
                          value={details.notes}
                          onChange={(e) =>
                            setDetails({ ...details, notes: e.target.value })
                          }
                          className="input-spa resize-none"
                        />
                      </div>
                    </div>

                    {/* Inline Rabies Compliance Choice */}
                    <div className="mt-6 rounded-2xl border border-sage-200 bg-sage-50/60 p-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-sage-700">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Rabies Vaccination Status</span>
                      </div>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                        {[
                          { id: 'portal-later', label: 'Upload in portal later' },
                          { id: 'on-file', label: 'Already uploaded' },
                          { id: 'attach-now', label: 'Attach file now' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setDetails({ ...details, vaccineOption: opt.id })
                            }
                            className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                              details.vaccineOption === opt.id
                                ? 'border-sage-500 bg-sage-500 text-white'
                                : 'border-sage-200 bg-white text-sage-700 hover:bg-sage-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {details.vaccineOption === 'attach-now' && (
                        <div className="mt-3">
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.webp,.heic"
                            onChange={(e) =>
                              setDetails({
                                ...details,
                                vaccineFileName: e.target.files?.[0]?.name || '',
                              })
                            }
                            className="block w-full text-xs text-taupe file:mr-3 file:rounded-full file:border-0 file:bg-sage-600 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-sage-700"
                          />
                        </div>
                      )}

                      {savedVaccines.length > 0 && details.vaccineOption === 'on-file' && (
                        <p className="mt-2.5 text-xs text-sage-700">
                          Found {savedVaccines.length} record(s) saved in this browser portal.
                        </p>
                      )}
                    </div>

                    {formError && (
                      <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {formError}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Sticky Summary */}
                <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
                  <div className="card-spa p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-sage-600">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Appointment Summary</span>
                    </div>

                    <div className="mt-4 space-y-3 border-b border-sand pb-5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-serif text-lg font-medium text-ink">
                            {activePkg.name}
                          </p>
                          <p className="text-xs text-taupe">
                            {activeSize.label} ({activeSize.weightRange})
                          </p>
                        </div>
                        <span className="font-semibold text-ink">
                          ${activePkg.prices[selectedSizeId]}
                        </span>
                      </div>

                      {selectedAddonIds.map((id) => {
                        const addon = ADDONS.find((a) => a.id === id);
                        if (!addon) return null;
                        return (
                          <div
                            key={id}
                            className="flex items-center justify-between text-xs text-taupe"
                          >
                            <span>{addon.name}</span>
                            <span className="font-semibold text-ink">+${addon.price}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 space-y-2 text-xs text-taupe">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4 shrink-0 text-sage-600" />
                        <span>{formatDisplayDate(selectedDate)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0 text-sage-600" />
                        <span>{selectedTime || 'Select a time'} · Est. {activePkg.duration}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between border-t border-sand pt-4">
                      <span className="text-sm font-semibold text-ink">Estimated Total</span>
                      <span className="font-serif text-3xl font-medium text-ink">
                        ${estimatedTotal}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-taupe">
                      Pay at pickup · No online deposit required
                    </p>

                    <button
                      type="submit"
                      className="btn-clay mt-5 w-full justify-center py-3.5 text-sm"
                    >
                      <span>Confirm Reservation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <p className="mt-3 text-center text-[11px] text-taupe">
                      Demo scheduling stored locally in your browser.
                    </p>
                  </div>

                  {/* Upcoming Saved Bookings */}
                  {savedBookings.length > 0 && (
                    <div className="card-spa p-5">
                      <h3 className="font-serif text-lg font-medium text-ink">
                        Saved Reservations ({savedBookings.length})
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {savedBookings.slice(0, 3).map((bk) => (
                          <li
                            key={bk.id}
                            className="flex items-start justify-between gap-2 rounded-2xl border border-sand bg-linen/70 p-3 text-xs"
                          >
                            <div>
                              <p className="font-semibold text-ink">
                                {bk.petName} · {bk.packageName}
                              </p>
                              <p className="mt-0.5 text-taupe">
                                {bk.date} at {bk.time}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setSavedBookings(deleteBooking(bk.id))}
                              aria-label={`Cancel reservation for ${bk.petName}`}
                              className="rounded-full p-1 text-taupe hover:bg-white hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </aside>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
