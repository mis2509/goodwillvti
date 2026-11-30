import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Layers } from 'lucide-react';
import {
  CATEGORY_SHOWCASES,
  CATEGORY_TABS,
  COURSES,
  CourseCategoryId,
  CourseProgram,
} from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface CoursesSectionProps {
  onSelectCourseForEnquiry: (course: CourseProgram) => void;
}

const SECTOR_ORDER: Exclude<CourseCategoryId, 'all'>[] = [
  'health',
  'agriculture',
  'hospitality',
  'beauty',
];

export function CoursesSection({
  onSelectCourseForEnquiry,
}: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategoryId>('all');

  const visibleSectors =
    activeCategory === 'all' ? SECTOR_ORDER : [activeCategory];

  return (
    <section
      id="courses"
      className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              Vocational Diploma Programs
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
              Career-Focused Courses Across Four Sectors
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every diploma program follows our core instructional model:{' '}
              <strong className="font-semibold text-navy-900">
                6 months theory and 6 months practical training
              </strong>
              .
            </p>
          </div>

          {/* Interactive category filter segmented tabs */}
          <div
            role="tablist"
            aria-label="Filter courses by department"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sector groups */}
        <div className="mt-12 space-y-14">
          {visibleSectors.map((sectorId) => {
            const showcase = CATEGORY_SHOWCASES[sectorId];
            const sectorCourses = COURSES.filter(
              (c) => c.categoryId === sectorId
            );

            return (
              <motion.div
                key={sectorId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
              >
                {/* Sector visual card */}
                <div className="lg:col-span-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-navy-900">
                    <ResilientImage
                      src={showcase.image}
                      alt={showcase.imageAlt}
                      className="h-full w-full object-cover"
                      fallbackTitle={showcase.label}
                      fallbackSubtitle={showcase.summary}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-gold-600 tabular-nums">
                      {sectorCourses.length}{' '}
                      {sectorCourses.length === 1 ? 'Program' : 'Programs'}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">
                      {showcase.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {showcase.summary}
                    </p>
                  </div>
                </div>

                {/* Course cards for this sector */}
                <div
                  className={`lg:col-span-8 grid grid-cols-1 gap-5 ${
                    sectorCourses.length > 1 ? 'sm:grid-cols-2' : 'sm:grid-cols-1'
                  }`}
                >
                  {sectorCourses.map((course) => (
                    <article
                      key={course.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs font-medium text-slate-500">
                          <span className="font-semibold tracking-wider text-gold-600">
                            {course.code}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-navy-900 font-semibold tabular-nums ml-auto">
                            <Clock
                              className="h-3.5 w-3.5 text-gold-600"
                              aria-hidden="true"
                            />
                            {course.duration}
                          </span>
                        </div>

                        <h4 className="mt-3 text-lg font-semibold leading-snug text-navy-900">
                          {course.title}
                        </h4>

                        <div className="mt-4 flex items-start gap-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                          <Layers
                            className="mt-0.5 h-4 w-4 shrink-0 text-navy-800"
                            aria-hidden="true"
                          />
                          <span>{course.trainingStructure}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => onSelectCourseForEnquiry(course)}
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-navy-900/20 bg-slate-50 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                        >
                          <span>Enquire for {course.code}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
