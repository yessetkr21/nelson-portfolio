import { Reveal } from "./reveal";

export function SectionHeading({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <Reveal>
      <div className="mb-12 edge-b pb-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="label text-accent">({index})</span>
          <span className="label text-ink-soft">{kicker}</span>
        </div>
        <h2 className="display mt-4 text-[clamp(2.25rem,7vw,5.5rem)] uppercase">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
