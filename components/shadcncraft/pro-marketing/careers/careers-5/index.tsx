import { LuArrowUpRight, LuBadgeDollarSign, LuBriefcase, LuClock3 } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/shadcncraft/pro-marketing/chip";
import {
  JobListing,
  JobListingAction,
  JobListingBadge,
  JobListingDescription,
  JobListingFooter,
  JobListingHeader,
  JobListingTitle,
} from "@/components/shadcncraft/pro-marketing/job-listing";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Careers5() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:flex-row lg:justify-between lg:gap-16 lg:px-8">
        <div className="w-full max-w-3xl max-lg:mx-auto lg:max-w-xs">
          <SectionHeading className="items-center text-center lg:items-start lg:text-left">
            <SectionHeadingTagline>Возможные роли</SectionHeadingTagline>
            <SectionHeadingTitle>Не одна новая профессия, а несколько реалистичных входов</SectionHeadingTitle>
            <SectionHeadingBody>
              Хороший переход часто начинается не с идеальной роли мечты, а с
              понятного следующего шага. Ниже несколько направлений, в которые
              люди часто переходят из смежного опыта через hh.ru.
            </SectionHeadingBody>
          </SectionHeading>
        </div>

        <div className="flex w-full max-w-3xl flex-col gap-5 max-lg:mx-auto lg:gap-9">
          <div className="flex flex-col">
            {careersData.map((career) => (
              <JobListing
                key={career.id}
                variant="card"
                className="rounded-none [&:first-child]:rounded-t-xl [&:last-child]:rounded-b-xl [&:not(:first-child)]:border-t-0"
              >
                <JobListingHeader>
                  <JobListingBadge>{career.badge}</JobListingBadge>
                  <JobListingTitle>{career.title}</JobListingTitle>
                  <JobListingDescription>{career.description}</JobListingDescription>
                </JobListingHeader>

                <JobListingFooter>
                  <div className="flex flex-wrap items-center gap-3">
                    {career.tags.map((tag) => (
                      <Chip key={tag.label} icon={<tag.icon />} label={tag.label} />
                    ))}
                  </div>

                  <JobListingAction className="self-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      render={<a href="https://hh.ru/search/vacancy" />}
                      nativeButton={false}
                    >
                      Смотреть <LuArrowUpRight />
                    </Button>
                  </JobListingAction>
                </JobListingFooter>
              </JobListing>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full sm:w-fit"
            render={<a href="https://hh.ru/search/vacancy" />}
            nativeButton={false}
            aria-label="Открыть вакансии"
          >
            Все вакансии <LuArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

const careersData = [
  {
    id: 1,
    badge: "Аналитика",
    title: "Junior / middle аналитик",
    description: "Частый вход для тех, у кого уже есть системность, работа с таблицами, отчётами, процессами и привычка видеть закономерности.",
    tags: [
      { icon: LuBriefcase, label: "Смежный вход" },
      { icon: LuClock3, label: "3-6 месяцев до старта" },
      { icon: LuBadgeDollarSign, label: "Рынок уже понятен" },
    ],
  },
  {
    id: 2,
    badge: "Операции",
    title: "Координатор проектов / operations",
    description: "Подходит тем, кто умеет держать сроки, договариваться с людьми, собирать задачи и не разваливаться в многозадачности.",
    tags: [
      { icon: LuBriefcase, label: "Сильные soft skills" },
      { icon: LuClock3, label: "Быстрый вход" },
      { icon: LuBadgeDollarSign, label: "Много бизнес-ролей" },
    ],
  },
  {
    id: 3,
    badge: "People",
    title: "Recruiter / HR coordinator",
    description: "Реалистичный маршрут для тех, кто силён в коммуникации, организации, интервью и умеет быстро разбираться в людях и задачах.",
    tags: [
      { icon: LuBriefcase, label: "Коммуникационный профиль" },
      { icon: LuClock3, label: "Вход через trainee/junior" },
      { icon: LuBadgeDollarSign, label: "Понятная карьерная лестница" },
    ],
  },
  {
    id: 4,
    badge: "Клиенты",
    title: "Customer success / account manager",
    description: "Хорошо ложится на опыт сервиса, продаж, сопровождения и длительной работы с ожиданиями клиентов.",
    tags: [
      { icon: LuBriefcase, label: "Переносимый клиентский опыт" },
      { icon: LuClock3, label: "Можно стартовать быстро" },
      { icon: LuBadgeDollarSign, label: "Много SaaS-ролей" },
    ],
  },
  {
    id: 5,
    badge: "Digital",
    title: "CRM / performance / content marketing",
    description: "Подходит тем, кто хочет перейти в digital через аналитику, гипотезы, контент, воронку и работу с метриками.",
    tags: [
      { icon: LuBriefcase, label: "Вход через специализацию" },
      { icon: LuClock3, label: "Нужны кейсы и практика" },
      { icon: LuBadgeDollarSign, label: "Разные треки роста" },
    ],
  },
] as const;
