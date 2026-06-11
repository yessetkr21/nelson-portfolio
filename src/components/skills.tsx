import { techStack } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8">
        <SectionHeading index="04" kicker="Stack" title="Tools of the trade" />
      </div>

      {/* full grid */}
      <div className="mx-auto mt-4 max-w-[100rem] px-5 md:px-8">
        <div className="grid grid-cols-2 border-l-2 border-t-2 border-ink sm:grid-cols-3 lg:grid-cols-6">
          {techStack.map((t, i) => (
            <Reveal key={t.name + i} delay={(i % 6) * 0.03}>
              <div className="group flex h-full flex-col gap-3 border-b-2 border-r-2 border-ink p-4 transition-colors hover:bg-accent hover:text-accent-ink">
                <div className="flex items-center justify-between">
                  <t.icon size={20} strokeWidth={1.5} />
                  <span className="font-mono text-[10px] text-ink-soft group-hover:text-accent-ink/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="text-xs font-medium uppercase tracking-tight">{t.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
