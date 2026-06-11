import { services } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8">
      <SectionHeading index="02" kicker="Services" title="What I deliver" />
      <div className="grid border-l-2 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.06}>
            <div className="group relative h-full border-b-2 border-r-2 border-ink p-7 transition-colors duration-200 hover:bg-ink hover:text-paper">
              <div className="flex items-start justify-between">
                <s.icon size={28} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-rotate-6" />
                <span className="font-mono text-xs text-ink-soft group-hover:text-paper">
                  ({String(i + 1).padStart(2, "0")})
                </span>
              </div>
              <h3 className="mt-8 text-xl font-bold uppercase tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft group-hover:text-paper/70">
                {s.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
