import { FACULTY_MEMBERS } from '../data/instituteData';

export function FacultySection() {
  return (
    <section
      id="faculty"
      className="bg-white py-16 sm:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Our Faculty
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
            Dedicated Academic &amp; Practical Instructors
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Students learn under qualified faculty members across nursing,
            biochemistry, medical laboratory technology, and computer science.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 font-display text-lg font-bold text-gold-400">
                  {member.initials}
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-gold-600">
                  {member.qualification}
                </p>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-4 text-xs font-medium text-slate-600">
                {member.department}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
