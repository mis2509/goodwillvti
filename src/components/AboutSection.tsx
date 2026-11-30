import { useEffect, useState } from 'react';
import { Award, Expand, X } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

const ABOUT_PILLARS = [
  {
    index: '01.',
    title: 'Trust-Led Institutional Governance',
    description:
      'Managed by GOODWILL EDUCATIONAL TRUST with a commitment to accessible, disciplined, and transparent vocational education for students across Tiruvannamalai District and Tamil Nadu.',
  },
  {
    index: '02.',
    title: 'Balanced Theory & Practical Training',
    description:
      'Every diploma program follows a structured 6 months theory and 6 months practical training approach so learners understand core principles and develop real workplace readiness.',
  },
  {
    index: '03.',
    title: 'Inclusive Career-Oriented Pathways',
    description:
      'Designed to welcome 10th pass, 12th pass/fail candidates, and degree holders into practical fields spanning paramedical care, agriculture, hospitality, and cosmetology.',
  },
];

export function AboutSection() {
  const [certPreviewOpen, setCertPreviewOpen] = useState(false);

  useEffect(() => {
    if (!certPreviewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certPreviewOpen]);

  return (
    <section id="about" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              About the Institution
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
              Skill-Focused Education Grounded in Real Practice
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              <strong className="font-semibold text-navy-900">
                {INSTITUTE_INFO.name}
              </strong>
              , managed by{' '}
              <strong className="font-semibold text-navy-900">
                {INSTITUTE_INFO.managedBy}
              </strong>{' '}
              (
              <span className="bg-amber-200/80 px-1.5 py-0.5 rounded-sm font-bold text-navy-950">
                {INSTITUTE_INFO.approvalRef}
              </span>
              ), serves aspiring students in Kilkodungalur and surrounding
              regions with practical, job-ready diploma education.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our educational mission is centered on bridging classroom
              instruction with applied hands-on experience. Rather than purely
              theoretical study, students build technical habits, workplace
              discipline, and sector-specific skills suited for hospitals,
              agricultural enterprises, hospitality establishments, and wellness
              studios.
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Managing Body
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy-900">
                    {INSTITUTE_INFO.managedBy}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Approval Reference
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-sm inline-block tabular-nums">
                    {INSTITUTE_INFO.approvalRef}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.index} className="p-6 sm:p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-display text-lg font-bold text-gold-600 tabular-nums shrink-0">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Course Completion Certificate Showcase */}
        <div
          id="certificate"
          className="mt-16 border-t border-slate-200 pt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-600">
              <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>Course Completion Certificate</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900 text-balance sm:text-3xl">
              Course Completion Certificate for Diploma Programmes
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Upon completing the prescribed theory and practical training for
              enrolled diploma programmes, students receive the institute&apos;s
              Course Completion Certificate issued under{' '}
              <span className="bg-amber-200/80 px-1.5 py-0.5 rounded-sm font-bold text-navy-950">
                {INSTITUTE_INFO.approvalRef}
              </span>
              .
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              The sample format shown here illustrates the official Goodwill
              Vocational Training Centre certificate documenting student
              enrolment period, diploma specialization, and Principal
              attestation.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setCertPreviewOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-navy-900 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <Expand className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>View Full Certificate Sample</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setCertPreviewOpen(true)}
              aria-label="Open full-size Course Completion Certificate sample"
              className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-navy-900/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white border border-slate-200">
                <ResilientImage
                  src={INSTITUTE_INFO.certificateImage}
                  alt="Goodwill Vocational Training Centre Course Completion Certificate sample"
                  className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  fallbackTitle="Course Completion Certificate"
                  fallbackSubtitle={INSTITUTE_INFO.name}
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-600">
                Sample Course Completion Certificate · Click to inspect full view
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {certPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Course Completion Certificate Sample"
          onClick={() => setCertPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-navy-800 bg-navy-950 text-white"
          >
            <div className="flex items-center justify-between gap-4 border-b border-navy-800 px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  {INSTITUTE_INFO.approvalRef}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  Course Completion Certificate Sample
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCertPreviewOpen(false)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 text-slate-200 hover:bg-navy-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center justify-center bg-slate-100 p-4 sm:p-6">
              <img
                src={INSTITUTE_INFO.certificateImage}
                alt="Goodwill Vocational Training Centre Course Completion Certificate sample"
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
