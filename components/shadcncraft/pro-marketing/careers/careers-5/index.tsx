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
            <SectionHeadingTitle>Реалистичные роли для старта</SectionHeadingTitle>
            <SectionHeadingBody>
              Не одна профессия мечты, а несколько понятных входов, которые
              можно быстро проверить через hh.ru.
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
    description: "Подходит тем, у кого уже есть системность, таблицы, отчёты и привычка видеть закономерности.",
    tags: [
      { icon: LuBriefcase, label: "Смежный вход" },
      { icon: LuClock3, label: "3-6 месяцев" },
      { icon: LuBadgeDollarSign, label: "Понятный вход" },
    ],
  },
  {
    id: 2,
    badge: "Операции",
    title: "Координатор проектов / operations",
    description: "Для тех, кто умеет держать сроки, людей и задачи под контролем.",
    tags: [
      { icon: LuBriefcase, label: "Сильные soft skills" },
      { icon: LuClock3, label: "Быстрый вход" },
      { icon: LuBadgeDollarSign, label: "Много ролей" },
    ],
  },
  {
    id: 3,
    badge: "People",
    title: "Recruiter / HR coordinator",
    description: "Хороший маршрут для сильной коммуникации, организации и интервью.",
    tags: [
      { icon: LuBriefcase, label: "Коммуникационный профиль" },
      { icon: LuClock3, label: "Trainee / junior" },
      { icon: LuBadgeDollarSign, label: "Понятный рост" },
    ],
  },
  {
    id: 4,
    badge: "Клиенты",
    title: "Customer success / account manager",
    description: "Подходит тем, у кого уже есть сервисный, клиентский или аккаунтский опыт.",
    tags: [
      { icon: LuBriefcase, label: "Переносимый клиентский опыт" },
      { icon: LuClock3, label: "Быстрый старт" },
      { icon: LuBadgeDollarSign, label: "SaaS и сервис" },
    ],
  },
] as const;
