import { BRAND, NAV_LINKS, TELEGRAM_URL } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-bg)]/80 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-semibold uppercase tracking-[0.18em] text-white">
          {BRAND}
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-400 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-neutral-950 transition hover:opacity-90"
        >
          Написать в Telegram
        </a>
      </div>
    </header>
  );
}
