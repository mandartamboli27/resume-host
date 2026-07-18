function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-12 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(62,106,225,0.12),_transparent_60%)]" />
          <div className="relative">
            <h2 className="text-3xl font-black sm:text-4xl">
              Let&apos;s talk infrastructure.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/50">
              Available for AWS DevOps roles — happy to walk through any
              project on this page.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:mandarmtamboli10@gmail.com"
                className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
              >
                <MailIcon /> mandarmtamboli10@gmail.com
              </a>
              <a
                href="tel:7741966536"
                className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
              >
                <PhoneIcon /> 7741966536
              </a>
              <a
                href="https://www.linkedin.com/in/mandar-tamboli-55a56113b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <span className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/60">
                <PinIcon /> Thane, Maharashtra
              </span>
            </div>
          </div>
        </div>
        <footer className="mt-10 text-center text-[11px] text-white/30">
          Mandar Tamboli — AWS DevOps Engineer · Built with Next.js · Last
          updated July 2026
        </footer>
      </div>
    </section>
  );
}
