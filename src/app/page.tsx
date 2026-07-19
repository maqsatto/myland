import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import OfferCard from "@/components/OfferCard";
import Catalog from "@/components/Catalog";
import AssistantChooser from "@/components/AssistantChooser";
import Footer from "@/components/Footer";

const steps = [
  {
    n: "1",
    title: "Выбираем боль",
    text: "Смотришь каталог и находишь знакомую рутину — заявки, переписка, тендеры.",
  },
  {
    n: "2",
    title: "Собираю MVP",
    text: "За 2–5 дней поднимаю рабочий сценарий на твоих инструментах: WhatsApp, таблицы, Telegram.",
  },
  {
    n: "3",
    title: "Проверяем на реальности",
    text: "Прогоняем тестовую заявку и смотришь результат своими глазами, а не на словах.",
  },
];

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <OfferCard />
      <Catalog />
      <AssistantChooser />

      <section id="how" className="mx-auto max-w-[1120px] px-6 pb-16">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Как работаю
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-6"
            >
              <p className="text-sm font-medium text-[var(--color-accent)]">{s.n}</p>
              <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-neutral-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
