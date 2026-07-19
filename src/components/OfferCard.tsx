import { TELEGRAM_URL } from "@/lib/config";

export default function OfferCard() {
  return (
    <section id="offer" className="mx-auto max-w-[1120px] px-6 pb-12">
      <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-7 transition hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-card-hover)] md:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-medium text-neutral-950">
              Первые 3 внедрения
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Первые 3 внедрения по сниженной цене
            </h2>
            <p className="mt-3 text-neutral-400">
              Соберу MVP за 2–5 дней. Подходит для салонов, магазинов, экспертов и агентств.
              Один рабочий сценарий — и рутина уходит.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="text-right">
              <p className="text-sm text-neutral-500">от</p>
              <p className="text-3xl font-semibold text-white">$60 / 5 000 ₽</p>
            </div>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Забрать место
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
