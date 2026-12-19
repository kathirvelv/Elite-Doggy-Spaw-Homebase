import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Trash2,
  Calendar,
  Lock,
  ArrowRight,
  X,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  getSavedVaccines,
  saveVaccineRecord,
  deleteVaccineRecord,
  evaluateVaccineStatus,
  generateRefCode,
  formatFileSize,
} from '../utils/storage';

const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/heic'];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function StatusBadge({ expirationDate }) {
  const info = evaluateVaccineStatus(expirationDate);
  if (info.status === 'compliant') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-700 ring-1 ring-inset ring-sage-200">
        <CheckCircle2 className="h-3.5 w-3.5" />
        <span>Compliant ({info.daysRemaining}d left)</span>
      </span>
    );
  }
  if (info.status === 'expiring') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-200">
        <AlertTriangle className="h-3.5 w-3.5" />
        <span>Expiring Soon ({info.daysRemaining}d)</span>
      </span>
    );
  }
  if (info.status === 'expired') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-inset ring-red-200">
        <XCircle className="h-3.5 w-3.5" />
        <span>Expired</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-oat px-3 py-1 text-xs font-semibold text-taupe">
      Pending Date
    </span>
  );
}

export default function VaccinesPage() {
  const fileInputRef = useRef(null);
  const [records, setRecords] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [fileInfo, setFileInfo] = useState(null);
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const [form, setForm] = useState({
    petName: '',
    ownerName: '',
    phone: '',
    email: '',
    clinicName: '',
    tagNumber: '',
    vaccinatedDate: '',
    expirationDate: '',
  });

  useEffect(() => {
    setRecords(getSavedVaccines());
  }, []);

  const liveStatus = evaluateVaccineStatus(form.expirationDate);

  const processFile = (file) => {
    setFileError('');
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const allowedExt = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic'];
    if (!ACCEPTED_TYPES.includes(file.type) && !allowedExt.includes(ext)) {
      setFileError('Please upload a PDF, JPG, PNG, WEBP, or HEIC vaccination certificate.');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setFileError('File exceeds 10 MB limit. Please upload a smaller photo or PDF.');
      return;
    }

    const isImage = file.type.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setFileInfo({
          name: file.name,
          size: file.size,
          type: file.type || `image/${ext}`,
          isImage: true,
          previewUrl: typeof reader.result === 'string' ? reader.result : null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type || 'application/pdf',
        isImage: false,
        previewUrl: null,
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.petName.trim() || !form.ownerName.trim() || !form.phone.trim()) {
      setFormError('Please enter your name, phone number, and your pup’s name.');
      return;
    }
    if (!form.expirationDate) {
      setFormError('Please enter the rabies vaccination expiration date.');
      return;
    }
    if (!fileInfo) {
      setFormError('Please attach a photo or PDF of the rabies vaccination record.');
      return;
    }

    const record = {
      id: generateRefCode('VAX'),
      ...form,
      petName: form.petName.trim(),
      ownerName: form.ownerName.trim(),
      phone: form.phone.trim(),
      clinicName: form.clinicName.trim() || 'Provided on certificate',
      fileName: fileInfo.name,
      fileSize: fileInfo.size,
      isImage: fileInfo.isImage,
      // Keep thumbnail small if stored in localStorage
      previewUrl:
        fileInfo.isImage && fileInfo.size < 350000 ? fileInfo.previewUrl : null,
      submittedAt: new Date().toISOString(),
    };

    const updated = saveVaccineRecord(record);
    setRecords(updated);
    setSubmittedRecord(record);
    setFileInfo(null);
    setForm({
      petName: '',
      ownerName: '',
      phone: '',
      email: '',
      clinicName: '',
      tagNumber: '',
      vaccinatedDate: '',
      expirationDate: '',
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveRecord = (id) => {
    setRecords(deleteVaccineRecord(id));
  };

  return (
    <div>
      <PageHeader
        eyebrow="Compliance & Intake Portal"
        title="Rabies Vaccination Upload"
        description="Submit your pup’s current rabies certificate once online before drop-off — no more texting blurry photos or chasing vet paperwork on appointment morning."
      >
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-sage-200 bg-white/90 px-4 py-2 text-xs font-medium text-sage-700">
          <Lock className="h-3.5 w-3.5" />
          <span>Demo portal: files &amp; records are checked and saved locally in your browser</span>
        </div>
      </PageHeader>

      <section className="py-12 lg:py-16">
        <div className="container-page">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Upload Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="card-spa p-6 sm:p-8"
                noValidate
              >
                <div className="flex items-start justify-between gap-4 border-b border-sand pb-5">
                  <div>
                    <h2 className="text-2xl font-medium text-ink">
                      Submit Rabies Record
                    </h2>
                    <p className="mt-1 text-sm text-taupe">
                      Accepted: PDF, JPG, PNG, WEBP, or HEIC (up to 10 MB).
                    </p>
                  </div>
                  {form.expirationDate && <StatusBadge expirationDate={form.expirationDate} />}
                </div>

                {/* Success Banner */}
                <AnimatePresence>
                  {submittedRecord && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-5 rounded-2xl border border-sage-200 bg-sage-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-600" />
                          <div>
                            <p className="text-sm font-semibold text-sage-700">
                              Record saved for {submittedRecord.petName} ({submittedRecord.id})
                            </p>
                            <p className="mt-0.5 text-xs text-sage-700/80">
                              Status:{' '}
                              <strong>
                                {evaluateVaccineStatus(submittedRecord.expirationDate).label}
                              </strong>
                              . Ready to book your calm 1-on-1 session.
                            </p>
                            <Link
                              to="/book"
                              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-600"
                            >
                              <span>Proceed to Online Booking</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSubmittedRecord(null)}
                          aria-label="Dismiss confirmation"
                          className="rounded-full p-1 text-sage-700/70 hover:bg-sage-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Error */}
                {formError && (
                  <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {formError}
                  </div>
                )}

                {/* Drag and Drop Zone */}
                <div className="mt-6">
                  <label className="label-spa">Vaccination Certificate File *</label>
                  <div
                    onDragEnter={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault();
                      setDragActive(false);
                    }}
                    onDrop={handleDrop}
                    className={`relative rounded-3xl border-2 border-dashed p-6 text-center transition-colors ${
                      dragActive
                        ? 'border-sage-500 bg-sage-50'
                        : fileInfo
                          ? 'border-sage-300 bg-sage-50/40'
                          : 'border-sand bg-linen/70 hover:border-sage-300 hover:bg-white'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,image/*,application/pdf"
                      onChange={(e) => processFile(e.target.files?.[0])}
                      className="sr-only"
                      id="vaccine-file-input"
                    />

                    {!fileInfo ? (
                      <label
                        htmlFor="vaccine-file-input"
                        className="flex cursor-pointer flex-col items-center gap-2.5"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sage-600 shadow-sm">
                          <Upload className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-semibold text-ink">
                          Click to upload or drag &amp; drop certificate
                        </p>
                        <p className="text-xs text-taupe">
                          Clear photo of vet receipt or official rabies PDF · Max 10 MB
                        </p>
                      </label>
                    ) : (
                      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:text-left">
                        <div className="flex items-center gap-3.5">
                          {fileInfo.isImage && fileInfo.previewUrl ? (
                            <img
                              src={fileInfo.previewUrl}
                              alt="Uploaded certificate preview"
                              className="h-16 w-16 shrink-0 rounded-2xl border border-sand object-cover"
                            />
                          ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sand bg-white text-sage-600">
                              <FileText className="h-7 w-7" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {fileInfo.name}
                            </p>
                            <p className="mt-0.5 text-xs text-taupe">
                              {formatFileSize(fileInfo.size)} · Ready to verify
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="vaccine-file-input"
                            className="cursor-pointer rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-oat"
                          >
                            Replace
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setFileInfo(null);
                              if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            aria-label="Remove selected file"
                            className="rounded-full border border-sand bg-white p-1.5 text-taupe hover:border-red-200 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  {fileError && (
                    <p className="mt-2 text-xs font-medium text-red-600">{fileError}</p>
                  )}
                </div>

                {/* Pet & Owner Details */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vax-pet" className="label-spa">
                      Pup’s Name *
                    </label>
                    <input
                      id="vax-pet"
                      type="text"
                      placeholder="e.g. Biscuit"
                      value={form.petName}
                      onChange={(e) => setForm({ ...form, petName: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-owner" className="label-spa">
                      Owner Full Name *
                    </label>
                    <input
                      id="vax-owner"
                      type="text"
                      placeholder="e.g. Hannah Brooks"
                      value={form.ownerName}
                      onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-phone" className="label-spa">
                      Mobile Number *
                    </label>
                    <input
                      id="vax-phone"
                      type="tel"
                      placeholder="(919) 555-0142"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-email" className="label-spa">
                      Email (optional)
                    </label>
                    <input
                      id="vax-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-clinic" className="label-spa">
                      Vet Clinic Name
                    </label>
                    <input
                      id="vax-clinic"
                      type="text"
                      placeholder="e.g. Smithfield Animal Hospital"
                      value={form.clinicName}
                      onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-tag" className="label-spa">
                      Rabies Tag / Serial #
                    </label>
                    <input
                      id="vax-tag"
                      type="text"
                      placeholder="Optional"
                      value={form.tagNumber}
                      onChange={(e) => setForm({ ...form, tagNumber: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-given" className="label-spa">
                      Date Administered
                    </label>
                    <input
                      id="vax-given"
                      type="date"
                      value={form.vaccinatedDate}
                      onChange={(e) => setForm({ ...form, vaccinatedDate: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                  <div>
                    <label htmlFor="vax-exp" className="label-spa">
                      Expiration Date *
                    </label>
                    <input
                      id="vax-exp"
                      type="date"
                      value={form.expirationDate}
                      onChange={(e) => setForm({ ...form, expirationDate: e.target.value })}
                      className="input-spa"
                    />
                  </div>
                </div>

                {/* Live Expiration Feedback */}
                {form.expirationDate && liveStatus.status === 'expired' && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      This expiration date has passed. North Carolina law requires an
                      active rabies vaccine before grooming drop-off — please ask your vet
                      for an updated certificate.
                    </span>
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-taupe">
                    Checked automatically prior to your Smithfield drop-off.
                  </p>
                  <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verify &amp; Save Record</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Sidebar: Compliance Guide + Saved Records */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="card-spa p-6 sm:p-7">
                <h3 className="text-xl font-medium text-ink">
                  Why We Verify Online
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm text-taupe">
                  {[
                    {
                      title: 'Safer Homebase Studio',
                      desc: 'Every visiting dog has a verified, up-to-date rabies vaccine on file.',
                    },
                    {
                      title: 'Zero Morning Delays',
                      desc: 'Drop-off stays calm and quick instead of calling your vet from the driveway.',
                    },
                    {
                      title: 'Automatic Expiration Alerts',
                      desc: 'Records expiring within 30 days are flagged automatically so renewals never sneak up.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                      <div>
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-oat/70 p-4">
                  <p className="text-xs font-semibold text-ink">Need to book too?</p>
                  <p className="mt-1 text-xs leading-relaxed text-taupe">
                    Once your certificate is saved here, jump right to the online booking
                    calendar to reserve a 1-on-1 time slot.
                  </p>
                  <Link
                    to="/book"
                    className="btn-secondary mt-3 w-full justify-center py-2.5 text-xs"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Go to Booking Calendar</span>
                  </Link>
                </div>
              </div>

              {/* Saved Records List */}
              <div className="card-spa p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-medium text-ink">
                    Your Uploaded Records
                  </h3>
                  <span className="rounded-full bg-oat px-2.5 py-0.5 text-xs font-semibold text-taupe">
                    {records.length}
                  </span>
                </div>

                {records.length === 0 ? (
                  <p className="mt-4 rounded-2xl border border-dashed border-sand bg-linen/60 p-5 text-center text-xs leading-relaxed text-taupe">
                    No records uploaded yet in this browser. Submit your pup’s rabies
                    certificate to see its live compliance badge here.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {records.map((rec) => (
                      <li
                        key={rec.id}
                        className="rounded-2xl border border-sand bg-linen/60 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-serif text-lg font-medium text-ink">
                              {rec.petName}
                            </p>
                            <p className="text-xs text-taupe">
                              {rec.ownerName} · Ref {rec.id}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveRecord(rec.id)}
                            aria-label={`Remove record for ${rec.petName}`}
                            className="rounded-full p-1.5 text-taupe transition-colors hover:bg-white hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <StatusBadge expirationDate={rec.expirationDate} />
                          <span className="text-xs text-taupe">
                            Exp: {rec.expirationDate}
                          </span>
                        </div>
                        <p className="mt-2 truncate text-[11px] text-taupe/80">
                          File: {rec.fileName} ({formatFileSize(rec.fileSize)})
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
