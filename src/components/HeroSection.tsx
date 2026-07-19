import { TELEGRAM_URL } from "@/lib/config";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 pt-16 pb-10 md:pt-24">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-neutral-400">
        AI-автоматизации для малого бизнеса в Казахстане
      </p>
      <h1 className="mt-5 max-w-[760px] text-[36px] font-semibold leading-[1.08] tracking-tight text-white md:text-[64px]">
        Собираю AI-системы, которые убирают ручную рутину в продажах, заявках и
        переписках
      </h1>
      <p className="mt-6 max-w-[640px] text-[18px] leading-relaxed text-neutral-400">
        Не «чатбот ради чатбота», а рабочий сценарий: клиент пишет, система собирает данные,
        менеджер получает готовую заявку или задачу.
      </p>
      <p className="mt-3 max-w-[640px] text-[18px] leading-relaxed text-neutral-400">
        Ниже — каталог конкретных внедрений. Выбираешь похожую боль, обсуждаем MVP, запускаем за
        пару дней.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#catalog"
          className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
        >
          Выбрать автоматизацию
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--color-line)] px-6 py-3 text-sm font-medium text-white transition hover:border-[var(--color-line-strong)] hover:bg-white/5"
        >
          Написать в Telegram
        </a>
      </div>
    </section>
  );
}
