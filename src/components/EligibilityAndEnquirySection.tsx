import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  COURSES,
  ELIGIBILITY_GROUPS,
  INSTITUTE_INFO,
} from '../data/instituteData';

interface EligibilityAndEnquirySectionProps {
  selectedCourseId: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  qualification: string;
  courseId: string;
  notes: string;
}

interface SubmittedEnquiry {
  referenceId: string;
  fullName: string;
  phone: string;
  qualification: string;
  courseLabel: string;
  submittedAt: string;
}

const QUALIFICATION_OPTIONS = [
  '10th Pass',
  '12th Pass',
  '12th Fail / Appeared',
  'Degree Holder',
];

export function EligibilityAndEnquirySection({
  selectedCourseId,
}: EligibilityAndEnquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    qualification: '12th Pass',
    courseId: selectedCourseId || COURSES[0].id,
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    if (selectedCourseId) {
      setForm((prev) => ({ ...prev, courseId: selectedCourseId }));
    }
  }, [selectedCourseId]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const trimmedName = form.fullName.trim();
    const cleanPhone = form.phone.replace(/\D/g, '');
    const trimmedEmail = form.email.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }

    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }

    if (!form.qualification) {
      nextErrors.qualification = 'Please select your highest qualification.';
    }

    if (!form.courseId) {
      nextErrors.courseId = 'Please select a course of interest.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedCourse =
      COURSES.find((c) => c.id === form.courseId) ?? COURSES[0];
    const cleanPhone = form.phone.replace(/\D/g, '');
    const refId = `GVTC-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    setSubmitted({
      referenceId: refId,
      fullName: form.fullName.trim(),
      phone: cleanPhone,
      qualification: form.qualification,
      courseLabel: `${selectedCourse.code} – ${selectedCourse.title}`,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });
  };

  const buildWhatsAppUrl = (enquiry: SubmittedEnquiry) => {
    const text = [
      `Hello Goodwill Vocational Training Center,`,
      `I would like to enquire about admission.`,
      `Reference: ${enquiry.referenceId}`,
      `Name: ${enquiry.fullName}`,
      `Mobile: ${enquiry.phone}`,
      `Qualification: ${enquiry.qualification}`,
      `Course: ${enquiry.courseLabel}`,
    ].join('\n');
    return `https://wa.me/${INSTITUTE_INFO.primaryWhatsApp}?text=${encodeURIComponent(
      text
    )}`;
  };

  const buildMailtoUrl = (enquiry: SubmittedEnquiry) => {
    const subject = `Admission Enquiry (${enquiry.referenceId}) - ${enquiry.courseLabel}`;
    const body = [
      `Dear Admissions Desk, Goodwill Vocational Training Center,`,
      ``,
      `Please share admission details for the following enquiry:`,
      `Reference ID: ${enquiry.referenceId}`,
      `Applicant Name: ${enquiry.fullName}`,
      `Mobile Number: ${enquiry.phone}`,
      `Qualification: ${enquiry.qualification}`,
      `Course Selected: ${enquiry.courseLabel}`,
    ].join('\n');
    return `mailto:${INSTITUTE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="eligibility"
      className="bg-white py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Admission Eligibility */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              Admission Eligibility
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
              Open Pathways for 10th, 12th &amp; Degree Applicants
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Goodwill Vocational Training Center welcomes learners from diverse
              academic backgrounds who want practical, skill-based career
              preparation.
            </p>

            <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
              {ELIGIBILITY_GROUPS.map((group) => (
                <div key={group.title} className="p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-navy-900"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-navy-900">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {group.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-navy-950 p-6 text-white">
              <p className="text-xs font-medium text-gold-400">
                Enquiry &amp; WhatsApp Desk · {INSTITUTE_INFO.enquiryPhone}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Prefer speaking directly or messaging on WhatsApp? Reach our
                official admission enquiry &amp; WhatsApp number{' '}
                <strong className="font-semibold text-white tabular-nums">
                  {INSTITUTE_INFO.enquiryPhone}
                </strong>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:+91${INSTITUTE_INFO.enquiryPhone}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Call {INSTITUTE_INFO.enquiryPhone}
                  </span>
                </a>
                <a
                  href={`https://wa.me/${INSTITUTE_INFO.primaryWhatsApp}?text=${encodeURIComponent(
                    'Hello Goodwill Vocational Training Center, I would like admission details.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span className="tabular-nums">
                    WhatsApp {INSTITUTE_INFO.enquiryPhone}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Admission Enquiry Form */}
          <div className="lg:col-span-7" id="admission-form">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
              <div className="border-b border-slate-200 pb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  Student Admission Enquiry
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">
                  Request Course Details &amp; Counselling
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fill in your academic background and preferred diploma program
                  to generate an instant admission enquiry reference.
                </p>
              </div>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 space-y-6 rounded-xl border border-emerald-200 bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-semibold text-navy-900">
                        Enquiry Prepared Successfully
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Reference ID:{' '}
                        <span className="font-semibold text-navy-900 tabular-nums">
                          {submitted.referenceId}
                        </span>{' '}
                        · Recorded on {submitted.submittedAt}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 border-t border-b border-slate-200 py-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Applicant Name</dt>
                      <dd className="font-medium text-navy-900">
                        {submitted.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Mobile Number</dt>
                      <dd className="font-medium text-navy-900 tabular-nums">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Qualification</dt>
                      <dd className="font-medium text-navy-900">
                        {submitted.qualification}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Selected Course</dt>
                      <dd className="font-medium text-navy-900">
                        {submitted.courseLabel}
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-navy-900">
                      Send your enquiry directly to our admissions team now:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(submitted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={buildMailtoUrl(submitted)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(null);
                          setForm((prev) => ({
                            ...prev,
                            fullName: '',
                            phone: '',
                            email: '',
                            notes: '',
                          }));
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Student Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName)
                            setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g., Karthik S."
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-qualification"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Qualification <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="enquiry-qualification"
                        value={form.qualification}
                        onChange={(e) =>
                          setForm({ ...form, qualification: e.target.value })
                        }
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      >
                        {QUALIFICATION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="student@example.com"
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-course"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Course of Interest <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-course"
                      value={form.courseId}
                      onChange={(e) =>
                        setForm({ ...form, courseId: e.target.value })
                      }
                      className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.code} – {course.title} ({course.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Questions or Preferred Callback Time (Optional)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      placeholder="Ask about batch schedules, practical sessions, or required documents..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-navy-800 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                    >
                      <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
                      <span>Submit Admission Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
