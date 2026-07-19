"use client";

import { useState } from "react";
import { automations, categories } from "@/lib/config";
import AutomationCard from "./AutomationCard";

export default function Catalog() {
  const [active, setActive] = useState("Все");

  const filtered =
    active === "Все"
      ? automations
      : automations.filter((a) => a.category === active);

  return (
    <section id="catalog" className="mx-auto max-w-[1120px] px-6 pb-12">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = cat.name === active;
          return (
            <button
              key={cat.name}
              onClick={() => setActive(cat.name)}
              className={
                "rounded-full border px-4 py-2 text-sm transition " +
                (isActive
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-neutral-950"
                  : "border-[var(--color-line)] text-neutral-300 hover:border-[var(--color-line-strong)] hover:bg-white/5")
              }
            >
              {cat.name} {cat.count}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {filtered.map((a) => (
          <AutomationCard key={a.id} automation={a} />
        ))}
      </div>
    </section>
  );
}
