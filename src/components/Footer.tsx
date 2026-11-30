import { INSTITUTE_INFO } from '../data/instituteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-navy-800 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={INSTITUTE_INFO.logoImage}
                alt="Goodwill Educational Trust logo"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full border border-amber-300/60 bg-white object-contain p-0.5 shrink-0"
              />
              <p className="font-display text-xl font-bold text-white">
                {INSTITUTE_INFO.name}
              </p>
            </div>
            <p className="mt-2.5 text-sm text-gold-400">
              Managed by {INSTITUTE_INFO.managedBy}
            </p>
            <p className="mt-1 text-xs font-bold text-amber-300 tabular-nums">
              {INSTITUTE_INFO.approvalRef}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {INSTITUTE_INFO.address}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a
                  href="#eligibility"
                  className="hover:text-white transition-colors"
                >
                  Admission Eligibility
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Campus Gallery
                </a>
              </li>
              <li>
                <a href="#faculty" className="hover:text-white transition-colors">
                  Our Faculty
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Admissions Contact
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-xs text-gold-400 tabular-nums">
                Enquiry &amp; WhatsApp: {INSTITUTE_INFO.enquiryPhone}
              </p>
              <p>
                <a
                  href={`mailto:${INSTITUTE_INFO.email}`}
                  className="text-white hover:text-gold-400 transition-colors"
                >
                  {INSTITUTE_INFO.email}
                </a>
              </p>
              <p className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                {INSTITUTE_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone}`}
                    className="hover:text-white transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {INSTITUTE_INFO.name}. Managed by{' '}
            {INSTITUTE_INFO.managedBy}.
          </p>
          <p>Kilkodungalur, Tiruvannamalai District, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
