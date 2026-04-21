export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const NAV_ITEMS: SiteLink[] = [
  { label: "Для кого", href: "#audience" },
  { label: "План перехода", href: "#roadmap" },
  { label: "Что мешает", href: "#mistakes" },
  { label: "Как помогает hh.ru", href: "#how-hh-helps" },
  { label: "Направления", href: "#directions" },
];

export const FOOTER_SECTIONS: Array<{ title: string; links: SiteLink[] }> = [
  {
    title: "Разделы",
    links: [
      { label: "Для кого это полезно", href: "#audience" },
      { label: "План перехода", href: "#roadmap" },
      { label: "Что мешает переходу", href: "#mistakes" },
      { label: "Как помогает hh.ru", href: "#how-hh-helps" },
      { label: "Куда часто переходят", href: "#directions" },
      { label: "Частые вопросы", href: "#faq" },
    ],
  },
  {
    title: "Материалы",
    links: [
      {
        label: "Скачать чек-лист перехода",
        href: "/files/hh-new-profession-checklist.txt",
      },
      {
        label: "Вакансии на hh.ru",
        href: "https://hh.ru/search/vacancy",
        external: true,
      },
      { label: "Блог hh.ru", href: "https://hh.ru/blog", external: true },
      {
        label: "Помощь соискателям",
        href: "https://hh.ru/article/services",
        external: true,
      },
    ],
  },
  {
    title: "hh.ru",
    links: [
      { label: "Главная", href: "https://hh.ru", external: true },
      {
        label: "Создать резюме",
        href: "https://hh.ru/applicant/resumes",
        external: true,
      },
      {
        label: "Карьерные статьи",
        href: "https://hh.ru/article",
        external: true,
      },
      { label: "Telegram", href: "https://t.me/hh_ru", external: true },
    ],
  },
];

export const CONTACT_LINKS = {
  phoneLabel: "hh.ru",
  phoneHref: "https://hh.ru",
  emailLabel: "Помощь соискателям",
  emailHref: "https://hh.ru/article/services",
};

export const SOCIAL_LINKS: SiteLink[] = [
  { label: "Telegram", href: "https://t.me/hh_ru", external: true },
  { label: "Habr", href: "https://habr.com/ru/companies/hh/", external: true },
  { label: "VKontakte", href: "https://vk.com/headhunter", external: true },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@headhunterrussia",
    external: true,
  },
];
