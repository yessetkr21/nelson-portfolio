import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { profile, meta } from "@/lib/content";
import { Reveal } from "./reveal";
import { Magnetic } from "./magnetic";

function Linkedin({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const cards = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: "Based in", value: profile.location, href: undefined },
  { icon: Linkedin, label: "LinkedIn", value: "in/nelsoncordoba", href: profile.linkedinUrl },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-[100rem]">
        <Reveal>
          <div className="label flex items-baseline justify-between edge-b pb-4 text-ink-soft">
            <span className="text-accent">(06)</span>
            <span>Contact</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="display mt-8 text-[clamp(2.75rem,12vw,10rem)] uppercase">
            Let&apos;s
            <br />
            build it
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <Reveal delay={0.05}>
            <p className="max-w-md text-base leading-relaxed text-ink md:text-lg">
              Let&apos;s discuss how Quickbase and the Power Platform can streamline your business
              processes. Currently {meta.available ? "open to new projects" : "fully booked"}.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 border-2 border-ink bg-ink px-8 py-5 font-mono text-sm font-semibold uppercase tracking-widest text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Start a conversation
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-14 grid border-l-2 border-t-2 border-ink sm:grid-cols-3">
          {cards.map((c) => {
            const Tag = c.href ? "a" : "div";
            return (
              <Tag
                key={c.label}
                {...(c.href ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between border-b-2 border-r-2 border-ink p-6 transition-colors hover:bg-ink hover:text-paper"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft group-hover:text-paper/60">
                    {c.label}
                  </span>
                  <p className="mt-1 text-sm font-medium">{c.value}</p>
                </div>
                <c.icon size={20} strokeWidth={1.5} />
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
