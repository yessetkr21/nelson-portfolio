import { profile, meta } from "@/lib/content";

export function Footer() {
  return (
    <footer className="edge-t px-5 py-6 md:px-8">
      <div className="mx-auto flex max-w-[100rem] flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-ink-soft sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 text-ink">
          <span className="grid h-7 w-7 place-items-center bg-ink text-[10px] font-bold text-paper">
            {meta.initials}
          </span>
          {profile.name}
        </div>
        <p>© {new Date().getFullYear()} — All rights reserved</p>
        <p>Built with Next.js 16 · Motion</p>
      </div>
    </footer>
  );
}
