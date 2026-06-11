import { experience, certifications } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8">
      <SectionHeading index="05" kicker="Journey" title="Experience" />
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
        {/* ruled timeline */}
        <div className="border-t-2 border-ink">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.06}>
              <div className="group grid gap-2 border-b-2 border-ink py-7 md:grid-cols-[auto_1fr] md:gap-8">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  {e.period}
                </span>
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight md:text-3xl">
                    {e.role}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{e.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* certs */}
        <Reveal delay={0.1}>
          <div className="edge p-6">
            <h3 className="label text-ink-soft">Certifications</h3>
            <ul className="mt-5">
              {certifications.map((c, i) => (
                <li
                  key={c}
                  className="flex items-baseline gap-3 border-t-2 border-ink py-4 text-sm font-medium uppercase tracking-tight first:border-t-0"
                >
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
