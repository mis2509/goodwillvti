import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

export function ContactSection() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    INSTITUTE_INFO.mapQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const mapDirectUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    INSTITUTE_INFO.mapQuery
  )}`;

  const whatsAppHref = `https://wa.me/${
    INSTITUTE_INFO.primaryWhatsApp
  }?text=${encodeURIComponent(
    'Hello Goodwill Vocational Training Center, I would like to enquire about vocational diploma admissions.'
  )}`;

  return (
    <section
      id="contact"
      className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Contact &amp; Campus Location
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
            Visit Our Campus or Reach Admissions Directly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Reach out by phone, email, or WhatsApp for admission schedules,
            eligibility guidance, and course details.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Details Column */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-7">
              {/* Address */}
              <div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                  <MapPin className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                  <span>Campus Address</span>
                </div>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">
                  {INSTITUTE_INFO.name}
                  <br />
                  {INSTITUTE_INFO.address}
                </p>
              </div>

              {/* Phone Numbers */}
              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                  <Phone className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                  <span>Enquiry, WhatsApp &amp; Campus Numbers</span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  Official Enquiry &amp; WhatsApp Number:{' '}
                  <strong className="font-semibold text-navy-900 tabular-nums">
                    {INSTITUTE_INFO.enquiryPhone}
                  </strong>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {INSTITUTE_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors tabular-nums whitespace-nowrap ${
                        phone === INSTITUTE_INFO.enquiryPhone
                          ? 'border-navy-900 bg-navy-900 text-white hover:bg-navy-800'
                          : 'border-slate-200 bg-slate-50 text-navy-900 hover:bg-navy-900 hover:text-white'
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                  <Mail className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                  <span>Official Email</span>
                </div>
                <a
                  href={`mailto:${INSTITUTE_INFO.email}`}
                  className="mt-2 inline-flex min-h-[40px] items-center gap-2 text-base font-medium text-navy-900 underline decoration-gold-500/70 underline-offset-4 hover:text-navy-700"
                >
                  {INSTITUTE_INFO.email}
                </a>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-8 border-t border-slate-200 pt-6 flex flex-wrap gap-3">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">
                  WhatsApp: {INSTITUTE_INFO.enquiryPhone}
                </span>
              </a>

              <a
                href={`mailto:${INSTITUTE_INFO.email}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Email Campus</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map Column */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 bg-slate-100">
              <iframe
                title="Goodwill Vocational Training Center Campus Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs sm:text-sm text-slate-600">
                Kilkodungalur, Tiruvannamalai District, Tamil Nadu – 604403
              </p>
              <a
                href={mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
