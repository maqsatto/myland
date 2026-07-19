import { BRAND, TELEGRAM_URL, GITHUB_URL, LINKEDIN_URL, NAV_LINKS } from "@/lib/config";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold uppercase tracking-[0.18em] text-white">
            {BRAND}
          </p>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            AI-автоматизации для малого бизнеса. Собираю понятные рабочие системы, а не
            «инновационные решения».
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-center text-sm font-medium text-neutral-950 transition hover:opacity-90"
          >
            Написать в Telegram
          </a>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-500 transition hover:text-neutral-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 transition hover:text-neutral-300"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 transition hover:text-neutral-300"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-[1120px] px-6 pb-8 text-xs text-neutral-600">
        © {new Date().getFullYear()} {BRAND}
      </div>
    </footer>
  );
}
