import { Building2, Compass, GraduationCap, HeartHandshake } from 'lucide-react';
import {
  INSTITUTE_INFO,
  PLACEMENT_WORKPLACES,
} from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

const LEARNING_ENVIRONMENT_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'Theory & Classroom Instruction',
    description:
      'Focused 6-month theoretical foundation covering essential terminology, safety practices, and sector concepts.',
  },
  {
    icon: Compass,
    title: 'Hands-On Practical Training',
    description:
      'Dedicated 6-month practical training schedule emphasizing equipment familiarity, clinical procedures, and applied fieldwork.',
  },
  {
    icon: HeartHandshake,
    title: 'Faculty Mentorship & Support',
    description:
      'Accessible guidance from qualified nursing, biochemistry, medical lab, and technical instructors throughout the diploma.',
  },
];

export function PlacementAndFacilitiesSection() {
  return (
    <>
      {/* Placement Opportunities */}
      <section
        id="placements"
        className="bg-navy-950 py-16 sm:py-24 text-white border-b border-navy-800"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Placement Opportunities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Workplace Pathways After Vocational Training
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Practical training prepares candidates to pursue opportunities
              across clinical, diagnostic, and community care workplaces.
              Employment depends on individual merit, completion of training,
              and employer selection requirements.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLACEMENT_WORKPLACES.map((place, index) => (
              <div
                key={place.name}
                className="rounded-xl border border-navy-800 bg-navy-900/70 p-6"
              >
                <div className="flex items-center justify-between text-xs font-medium text-gold-400">
                  <span className="tabular-nums">0{index + 1}.</span>
                  <Building2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {place.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {place.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Learning Environment */}
      <section
        id="facilities"
        className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900">
                  <ResilientImage
                    src={INSTITUTE_INFO.facilitiesImage}
                    alt="Practical training hall and classroom environment at Goodwill Vocational Training Center"
                    className="h-full w-full object-cover"
                    fallbackTitle="Practical Learning Environment"
                    fallbackSubtitle="Classroom instruction and hands-on practical training wing"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                Campus Facilities &amp; Environment
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
                Structured Learning Environment &amp; Student Support
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Located in Kilkodungalur, Tiruvannamalai District, our campus
                provides an organized setting tailored to both foundational
                classroom learning and hands-on vocational demonstrations.
              </p>

              <div className="mt-8 space-y-6">
                {LEARNING_ENVIRONMENT_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy-900">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-navy-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
