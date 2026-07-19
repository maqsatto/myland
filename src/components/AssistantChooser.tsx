import { TELEGRAM_URL, assistantOptions } from "@/lib/config";

export default function AssistantChooser() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 pb-16">
      <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-7 md:p-9">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Не знаешь, что автоматизировать?
        </h2>
        <p className="mt-3 max-w-2xl text-neutral-400">
          Выбери знакомую ситуацию — напишу, какой сценарий её закроет, и пришлю пример.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {assistantOptions.map((opt) => (
            <a
              key={opt}
              href={`${TELEGRAM_URL}?text=${encodeURIComponent(opt)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-neutral-200 transition hover:border-[var(--color-line-strong)] hover:bg-white/5"
            >
              {opt}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
