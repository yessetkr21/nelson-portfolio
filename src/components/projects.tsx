import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8">
      <SectionHeading index="03" kicker="Work" title="Selected work" />

      <div className="border-t-2 border-ink">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article className="group grid gap-6 border-b-2 border-ink py-10 md:grid-cols-[auto_1fr_1fr] md:gap-10">
              {/* index */}
              <div className="display text-stroke text-5xl md:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* image */}
              <div className="relative overflow-hidden border-2 border-ink">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={760}
                  height={520}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="aspect-[4/3] w-full object-cover contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute bottom-0 left-0 flex items-end gap-2 bg-accent px-3 py-2 text-accent-ink">
                  <span className="display text-2xl leading-none">{p.metric}</span>
                  <span className="pb-0.5 text-[9px] uppercase tracking-widest">{p.metricLabel}</span>
                </div>
              </div>

              {/* content */}
              <div className="flex flex-col">
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="border border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-4xl">
                  {p.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">{p.desc}</p>

                <div className="mt-5 flex items-center gap-3 border-t border-hair pt-4">
                  <span className="text-accent">↑</span>
                  <span className="text-sm font-medium">{p.result}</span>
                </div>

                <button
                  type="button"
                  className="mt-6 inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest"
                >
                  <span className="bg-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                    View case study
                  </span>
                  <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
