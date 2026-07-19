import { TELEGRAM_URL } from "@/lib/config";
import type { Automation } from "@/lib/config";

const detailItems = (a: Automation) => [
  { label: "Зачем бизнесу", value: a.details.why },
  { label: "Кому пригодится", value: a.details.who },
  { label: "Что останется", value: a.details.remains },
  { label: "Что можно повторить", value: a.details.repeat },
  { label: "Проверка на реальности", value: a.details.reality },
  { label: "Что реально заработает", value: a.details.works },
];

export default function AutomationCard({ automation: a }: { automation: Automation }) {
  return (
    <article className="flex flex-col rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-card-hover)] md:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-[var(--color-line)] px-2.5 py-0.5 text-[11px] text-neutral-300">
          {a.category}
        </span>
        <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] font-medium text-neutral-950">
          {a.status}
        </span>
      </div>

      <div className="mb-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-1.5">
        <FlowBlock title="На входе" text={a.flow.input} />
        <Arrow />
        <FlowBlock title="Автоматизация" text={a.flow.automation} />
        <Arrow />
        <FlowBlock title="На выходе" text={a.flow.output} />
      </div>

      <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
        {a.title}
      </h3>
      <p className="mt-2 text-sm text-neutral-400">{a.description}</p>

      <div className="mt-4 grid gap-3 border-t border-[var(--color-line)] pt-4">
        <div>
          <p className="text-xs text-neutral-500">Понадобится</p>
          <p className="mt-0.5 text-xs text-neutral-300">{a.requires.join(" · ")}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-500">Срок · цена · кому</p>
          <p className="mt-0.5 text-xs text-neutral-300">
            {a.meta.days} · от ${a.meta.priceUsd} / {a.meta.priceRub.toLocaleString("ru-RU")} ₽ ·{" "}
            {a.meta.forWhom}
          </p>
        </div>
      </div>

      <details className="group mt-4">
        <summary className="cursor-pointer list-none text-xs font-medium text-neutral-300 transition hover:text-white">
          <span className="border-b border-dotted border-neutral-600">Подробнее про сценарий</span>
        </summary>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {detailItems(a).map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[var(--color-line)] bg-black/20 p-3"
            >
              <p className="text-[10px] uppercase tracking-wide text-neutral-500">{item.label}</p>
              <p className="mt-1 text-xs text-neutral-200">{item.value}</p>
            </div>
          ))}
        </div>
      </details>

      <div className="mt-4 pt-1">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:opacity-90"
        >
          Хочу такое
        </a>
      </div>
    </article>
  );
}

function FlowBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-line)] bg-black/20 p-2.5">
      <p className="text-[10px] uppercase tracking-wide text-neutral-500">{title}</p>
      <p className="mt-1 text-[11px] leading-snug text-neutral-200">{text}</p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-neutral-600" aria-hidden>
      →
    </div>
  );
}
