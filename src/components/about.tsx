import { profile } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const highlights = [
  "Business process automation",
  "Low-code app development",
  "Relational data modeling",
  "External system integration",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8">
      <SectionHeading index="01" kicker="About" title="Systems that work" />

      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="label text-center text-ink-soft">
            A note on practice — {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-8 text-center text-xl leading-snug md:text-3xl md:leading-snug">
            <span className="mr-2 font-black text-accent">
              {profile.about.charAt(0)}
            </span>
            {profile.about.slice(1)}
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 max-w-2xl border-t-2 border-ink">
          {highlights.map((h, i) => (
            <Reveal key={h} delay={0.1 + i * 0.08}>
              <li className="group flex items-center gap-4 border-b-2 border-ink py-4 transition-colors hover:bg-ink hover:text-paper">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="text-lg font-medium uppercase tracking-tight md:text-xl">
                  {h}
                </span>
                <span className="ml-auto font-mono text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-paper">
                  ↗
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
