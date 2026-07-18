export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-black">
            MT
          </div>
          <span className="text-sm font-semibold tracking-wide">
            MANDAR TAMBOLI
          </span>
        </div>
        <nav className="hidden gap-8 text-xs font-medium uppercase tracking-widest text-white/60 md:flex">
          <a href="#console" className="transition hover:text-white">
            Console
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>
          <a href="#education" className="transition hover:text-white">
            Education
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/mandar-tamboli-55a56113b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-accent hover:text-accent"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
            </svg>
          </a>
          <a
            href="mailto:mandarmtamboli10@gmail.com"
            className="rounded bg-white px-4 py-2 text-xs font-bold text-slate-900 transition hover:bg-white/90"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
