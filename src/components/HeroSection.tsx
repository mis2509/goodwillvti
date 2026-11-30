import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onApplyClick: () => void;
  onExploreCoursesClick: () => void;
}

export function HeroSection({
  onApplyClick,
  onExploreCoursesClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 text-white border-b border-navy-800"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left content column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-gold-400">
              {INSTITUTE_INFO.managedBy}
              <span aria-hidden="true" className="mx-2 text-slate-500">
                ·
              </span>
              <span className="font-bold text-amber-300 underline decoration-amber-400 decoration-2 underline-offset-4">
                {INSTITUTE_INFO.approvalRef}
              </span>
            </p>

            <div className="mt-4 flex items-center gap-3">
              <img
                src={INSTITUTE_INFO.logoImage}
                alt="Goodwill Educational Trust logo"
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full border border-amber-300/60 bg-white object-contain p-0.5 shrink-0"
              />
              <p className="text-sm sm:text-base font-semibold tracking-wider text-slate-100 uppercase">
                {INSTITUTE_INFO.name}
              </p>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-[3.15rem] lg:leading-[1.12]">
              Practical Vocational Training for Healthcare, Agriculture &amp; Service Careers
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Build hands-on technical competence in Paramedical Sciences,
              Agriculture &amp; Allied Technology, Hotel Management, and
              Beautician Studies—combining 6 months of structured theory with 6
              months of practical training.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApplyClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm sm:text-base font-semibold text-navy-950 hover:bg-gold-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCoursesClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-500/70 bg-navy-900/60 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-navy-800 hover:border-slate-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <BookOpen className="h-4 w-4 text-gold-400" aria-hidden="true" />
                <span>Explore Courses</span>
              </button>
            </div>
          </motion.div>

          {/* Right media column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-navy-700/80 sm:h-96 lg:h-full lg:min-h-[420px]">
              <ResilientImage
                src={INSTITUTE_INFO.heroImage}
                alt="Vocational healthcare trainees practicing clinical diagnostic skills under instructor supervision at Goodwill Vocational Training Center"
                className="h-full w-full object-cover"
                fallbackTitle={INSTITUTE_INFO.name}
                fallbackSubtitle="Practical Paramedical & Vocational Training Campus"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wide text-gold-400">
                  Kilkodungalur Campus · Tiruvannamalai District
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white">
                  Guided classroom theory paired with supervised practical training
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column institutional strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-navy-800 rounded-xl border border-navy-800 bg-navy-900/70 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5 bg-gradient-to-br from-amber-500/15 to-transparent">
            <p className="text-xs font-semibold text-amber-300">Registration Reference</p>
            <p className="mt-1.5 text-sm font-bold text-amber-200 tabular-nums">
              Reg. NCVRT/TN/2418 VTC
            </p>
            <p className="mt-0.5 text-xs font-semibold text-amber-300">New Delhi</p>
          </div>

          <div className="p-5 sm:border-t-0">
            <p className="text-xs font-medium text-gold-400">Training Structure</p>
            <p className="mt-1.5 text-sm font-semibold text-white tabular-nums">
              6 + 6 Months Format
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              6 months theory and 6 months practical
            </p>
          </div>

          <div className="p-5 sm:border-t lg:border-t-0 sm:border-navy-800">
            <p className="text-xs font-medium text-gold-400">Admission Eligibility</p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              10th, 12th &amp; Degree
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              10th pass, 12th pass/fail &amp; graduates
            </p>
          </div>

          <div className="p-5 sm:border-t lg:border-t-0 sm:border-navy-800">
            <p className="text-xs font-medium text-gold-400">Programs Offered</p>
            <p className="mt-1.5 text-sm font-semibold text-white tabular-nums">
              7 Diploma Courses
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              Health, Agriculture, Hotel &amp; Beauty
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
