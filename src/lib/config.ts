export const BRAND = "MakuTech";
export const TELEGRAM_URL = "https://t.me/maqsatto_2";
export const GITHUB_URL = "https://github.com/maqsatto";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/maqsat-syrtbay-3b4061380?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

export const NAV_LINKS = [
  { label: "Каталог", href: "#catalog" },
  { label: "Кейсы", href: "#cases" },
  { label: "Как работаю", href: "#how" },
  { label: "Цены", href: "#offer" },
  { label: "Связаться", href: "#contact" },
];

export type Automation = {
  id: string;
  category: string;
  status: string;
  flow: {
    input: string;
    automation: string;
    output: string;
  };
  title: string;
  description: string;
  requires: string[];
  meta: {
    days: string;
    priceUsd: number;
    priceRub: number;
    forWhom: string;
  };
  details: {
    why: string;
    who: string;
    remains: string;
    repeat: string;
    reality: string;
    works: string;
  };
};

export const automations: Automation[] = [
  {
    id: "whatsapp-admin",
    category: "WhatsApp",
    status: "Можно внедрить",
    flow: {
      input: "Клиент пишет в WhatsApp",
      automation: "AI уточняет услугу, дату, бюджет",
      output: "Менеджер получает готовую заявку",
    },
    title: "Клиенты пишут в WhatsApp, а ты получаешь готовую заявку",
    description:
      "Система собирает имя, услугу, дату и контакт, а потом отправляет структурированную заявку в Telegram или таблицу.",
    requires: ["WhatsApp Business", "Google Sheets", "Telegram", "AI API"],
    meta: {
      days: "3 дня",
      priceUsd: 65,
      priceRub: 5500,
      forWhom: "салоны, магазины, эксперты",
    },
    details: {
      why: "Заявки не теряются в переписке и не зависят от настроения менеджера.",
      who: "Малый бизнес, где клиенты приходят в мессенджер, а не на сайт.",
      remains: "Настроенный бот, таблица заявок и инструкция, как править ответы.",
      repeat: "Тот же шаблон под любую нишу — меняется только список вопросов.",
      reality: "Тестовая заявка из WhatsApp падает в Telegram за 10 секунд.",
      works: "Бот отвечает 24/7 и не забывает переспросить про дату.",
    },
  },
  {
    id: "instagram-lead",
    category: "Instagram",
    status: "Можно внедрить",
    flow: {
      input: "Подписчик комментирует пост",
      automation: "Бот пишет в Direct и собирает контакт",
      output: "Заявка в CRM / Telegram",
    },
    title: "Instagram-комментарий превращается в заявку",
    description:
      "Человек пишет «хочу» под постом — бот сам уводит его в Direct, уточняет детали и приносит готовый лид.",
    requires: ["Instagram Business", "Telegram", "AI API"],
    meta: {
      days: "4 дня",
      priceUsd: 75,
      priceRub: 6400,
      forWhom: "магазины, блогеры, услуги",
    },
    details: {
      why: "Лиды не остаются в комментариях, где их никто не обработает.",
      who: "Те, кто льёт трафик в Instagram и теряет его на этапе Direct.",
      remains: "Сценарий диалога и подключённый канал уведомлений.",
      repeat: "Меняешь триггер-слово — и тот же механизм работает на другой нишe.",
      reality: "Комментарий → Direct → заявка в Telegram за один вечер.",
      works: "Бот не спамит, отвечает только на релевантные комментарии.",
    },
  },
  {
    id: "form-to-telegram",
    category: "Продажи",
    status: "Можно внедрить",
    flow: {
      input: "Клиент заполняет форму на сайте",
      automation: "Заявка форматируется и тегируется",
      output: "Уведомление в Telegram-канал",
    },
    title: "Заявка из формы сразу падает в Telegram",
    description:
      "Никаких почтовых ящиков: заявка приходит в удобный чат с темой, ответственным и ссылкой на клиента.",
    requires: ["Сайт / форма", "Telegram", "Webhook"],
    meta: {
      days: "2 дня",
      priceUsd: 55,
      priceRub: 4700,
      forWhom: "сайты услуг, лендинги",
    },
    details: {
      why: "Менеджер видит заявку мгновенно и отвечает пока клиент рядом.",
      who: "Владельцы сайтов, у которых почта проверяется раз в день.",
      remains: "Webhook-скрипт и настроенный Telegram-канал заявок.",
      repeat: "Один и тот же код под любую форму — меняется только набор полей.",
      reality: "Отправляешь тестовую форму — заявка в чате через 2 секунды.",
      works: "Каждая заявка получает тему и ответственного автоматически.",
    },
  },
  {
    id: "price-to-proposal",
    category: "Документы",
    status: "MVP за 3 дня",
    flow: {
      input: "Клиент присылает прайс-лист",
      automation: "AI собирает КП по шаблону",
      output: "Готовое коммерческое предложение",
    },
    title: "Прайс-лист превращается в коммерческое предложение",
    description:
      "Загружаешь прайс — система подставляет нужные позиции, цены и оформляет КП в пару кликов.",
    requires: ["Google Docs", "AI API", "Шаблон КП"],
    meta: {
      days: "3 дня",
      priceUsd: 70,
      priceRub: 6000,
      forWhom: "поставщики, агентства",
    },
    details: {
      why: "КП собирается за минуты, а не за час ручного копирования.",
      who: "Менеджеры, которые отправляют много похожих предложений.",
      remains: "Шаблон КП и связка с твоим прайсом.",
      repeat: "Меняешь шапку и логотип — КП под нового клиента готово.",
      reality: "Кидаешь прайс — получаешь оформленное КП на проверку.",
      works: "Цены и позиции берутся только из твоего прайса, без выдумок.",
    },
  },
  {
    id: "tenders-alerts",
    category: "Рутина",
    status: "Скоро",
    flow: {
      input: "Появляется новый тендер",
      automation: "Фильтрует по твоим критериям",
      output: "Уведомление в Telegram",
    },
    title: "Тендеры приходят в Telegram по твоим фильтрам",
    description:
      "Система мониторит площадки и присылает только те тендеры, которые подходят по бюджету и теме.",
    requires: ["Источник тендеров", "Telegram", "Фильтры"],
    meta: {
      days: "5 дней",
      priceUsd: 90,
      priceRub: 7600,
      forWhom: "подрядчики, поставщики",
    },
    details: {
      why: "Не нужно вручную листать десятки площадок каждый день.",
      who: "Компании, которые живут на тендерах и боятся пропустить подходящий.",
      remains: "Настроенный мониторинг и список фильтров.",
      repeat: "Добавляешь критерий — и охват растёт без перенастройки.",
      reality: "Утром в чате — 3 тендера, которые реально подходят.",
      works: "Шлёт только совпадения, без мусорных рассылок.",
    },
  },
  {
    id: "email-to-task",
    category: "Рутина",
    status: "Можно внедрить",
    flow: {
      input: "Приходит письмо",
      automation: "AI выделяет задачу и срок",
      output: "Карточка в Notion / Trello",
    },
    title: "Письмо становится задачей в Notion / Trello",
    description:
      "Важное письмо превращается в задачу с ответственным, дедлайном и кратким смыслом — ничего не провисает.",
    requires: ["Почта", "Notion или Trello", "AI API"],
    meta: {
      days: "3 дня",
      priceUsd: 65,
      priceRub: 5500,
      forWhom: "команды, фрилансеры",
    },
    details: {
      why: "Задачи из почты больше не теряются между письмами.",
      who: "Те, кто ведёт задачи в Notion/Trello, но получает входящее в почту.",
      remains: "Связка почты и доски задач + правила разбора.",
      repeat: "Тот же конвейер под любой ящик и любую доску.",
      reality: "Письмо → карточка с дедлайном в доске за 20 секунд.",
      works: "Отсеивает спам и создаёт задачу только из дела.",
    },
  },
  {
    id: "online-booking",
    category: "Запись",
    status: "Можно внедрить",
    flow: {
      input: "Клиент выбирает время на странице",
      automation: "Проверяет слот и фиксирует запись",
      output: "Заявка на email и в таблицу",
    },
    title: "Онлайн-запись для салона без лишних сервисов",
    description:
      "Клиент открывает страницу, выбирает свободное время, а владелец получает заявку на email и в таблицу.",
    requires: ["Страница записи", "Google Sheets", "Email"],
    meta: {
      days: "4 дня",
      priceUsd: 75,
      priceRub: 6400,
      forWhom: "салоны, мастера, клиники",
    },
    details: {
      why: "Не нужно платить за тяжёлые сервисы записи ради базовой функции.",
      who: "Салоны и мастера, где запись идёт в ручном режиме.",
      remains: "Страница записи и таблица с расписанием.",
      repeat: "Меняешь услуги и слоты — запись подстроилась сама.",
      reality: "Клиент бронирует слот — заявка в почте через секунду.",
      works: "Занятые слоты блокируются, двойных записей нет.",
    },
  },
  {
    id: "qr-whatsapp",
    category: "WhatsApp",
    status: "Можно внедрить",
    flow: {
      input: "Клиент сканирует QR-код",
      automation: "Открывает WhatsApp с готовым текстом",
      output: "Клиент сразу пишет заявку",
    },
    title: "QR-код открывает WhatsApp с готовым текстом",
    description:
      "На визитке, упаковке или стойке — код, который сразу открывает чат с твоим предложением, без поиска контакта.",
    requires: ["QR-код", "WhatsApp Business", "Шаблон текста"],
    meta: {
      days: "2 дня",
      priceUsd: 50,
      priceRub: 4200,
      forWhom: "точки, кафе, события",
    },
    details: {
      why: "Клиент не ищет тебя — он один раз сканирует и сразу пишет.",
      who: "Офлайн-бизнес, который хочет ловить клиентов с визиток и стоек.",
      remains: "QR-код и заготовленный текст сообщения.",
      repeat: "Меняешь текст и ссылку — код для новой акции готов.",
      reality: "Сканируешь код — открывается чат с твоим предложением.",
      works: "Текст уже вписан, клиенту остаётся нажать «отправить».",
    },
  },
];

export const categories = (() => {
  const counts: Record<string, number> = {};
  for (const a of automations) {
    counts[a.category] = (counts[a.category] ?? 0) + 1;
  }
  const list = [{ name: "Все", count: automations.length }];
  for (const [name, count] of Object.entries(counts)) {
    list.push({ name, count });
  }
  return list;
})();

export const assistantOptions = [
  "У нас заявки теряются",
  "Клиенты пишут одно и то же",
  "Нужно быстрее отвечать",
  "Хочу связать Instagram / WhatsApp / таблицы",
];
