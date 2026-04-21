import {
  Analytics01Icon,
  Alert02Icon,
  AlertCircleIcon,
  HourglassIcon,
  LinkSquare02Icon,
  SearchFocusIcon,
  UserMultiple02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { FeaturedIcon } from "@/components/shadcncraft/pro-marketing/featured-icon";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits13() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Что мешает</SectionHeadingTagline>
          <SectionHeadingTitle>
            Что чаще всего тормозит переход
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Обычно проблема не в мотивации, а в размытом выборе роли и слишком
            долгой подготовке без проверки о рынок.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-12 md:grid-cols-2 lg:gap-9">
          {benefitsData.map((benefit) => (
            <div
              key={benefit.title}
              className="group flex flex-col gap-4 rounded-xl border bg-card p-6"
            >
              <FeaturedIcon size="lg">
                <HugeiconsIcon icon={benefit.icon} />
              </FeaturedIcon>

              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-lg font-normal text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefitsData: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}> = [
  {
    icon: Analytics01Icon,
    title: "Слишком широкая цель",
    description:
      "Фраза «хочу в новую сферу» вдохновляет, но не помогает выбрать первую реальную роль.",
  },
  {
    icon: UserMultiple02Icon,
    title: "Обнуление прошлого опыта",
    description:
      "Из-за этого теряются переносимые навыки и сильные аргументы, которые уже есть.",
  },
  {
    icon: LinkSquare02Icon,
    title: "Один курс вместо стратегии",
    description:
      "Курс полезен, но без роли, подачи и проверки о рынок он редко решает задачу.",
  },
  {
    icon: SearchFocusIcon,
    title: "Слабая связь с реальными вакансиями",
    description:
      "Без живых вакансий легко готовиться в общем, а не к реальному уровню входа.",
  },
  {
    icon: HourglassIcon,
    title: "Ожидание идеальной готовности",
    description:
      "Рынок показывает слабые места быстрее любой бесконечной подготовки.",
  },
  {
    icon: AlertCircleIcon,
    title: "Невнятный рассказ о переходе",
    description:
      "Если не объяснить логику перехода, он выглядит случайным и рискованным для работодателя.",
  },
  {
    icon: UserGroupIcon,
    title: "Нет коротких итераций",
    description:
      "Без цикла «посмотрел -> обновил -> откликнулся» переход остаётся размышлением.",
  },
];
