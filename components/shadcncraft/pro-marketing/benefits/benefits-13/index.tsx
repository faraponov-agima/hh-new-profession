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
          <SectionHeadingTagline>Что чаще всего мешает</SectionHeadingTagline>
          <SectionHeadingTitle>
            Переход буксует не только из-за навыков, но и из-за неверной логики движения
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Обычно люди застревают не потому, что им совсем нечего показать, а
            потому что они выбирают слишком широкий путь, недооценивают прошлый
            опыт или слишком долго готовятся вместо проверки себя об рынок.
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
      "Формулировка вроде «хочу в новую сферу» звучит вдохновляюще, но не помогает выбрать первую реальную роль и ближайшие действия.",
  },
  {
    icon: UserMultiple02Icon,
    title: "Обнуление прошлого опыта",
    description:
      "Когда человек считает себя полным новичком, он теряет сильные переносимые навыки, зрелость и аргументы, которые уже есть у него на руках.",
  },
  {
    icon: LinkSquare02Icon,
    title: "Один курс вместо стратегии",
    description:
      "Обучение полезно, но оно не заменяет выбор роли, сборку подачи и проверку себя о рынок. Без этого даже хороший курс мало что решает.",
  },
  {
    icon: SearchFocusIcon,
    title: "Слабая связь с реальными вакансиями",
    description:
      "Если не смотреть на живые требования на hh.ru, легко готовиться к профессии в общем, а не к тому уровню, куда можно попасть уже сейчас.",
  },
  {
    icon: HourglassIcon,
    title: "Ожидание идеальной готовности",
    description:
      "Многие слишком долго шлифуют себя в теории и не идут в реальные отклики, хотя именно рынок быстрее всего показывает, где нужна корректировка.",
  },
  {
    icon: AlertCircleIcon,
    title: "Невнятный рассказ о переходе",
    description:
      "Если в резюме и в коммуникации не объяснить, почему вы идёте в новую роль и что уже умеете, переход выглядит случайным и рискованным для работодателя.",
  },
  {
    icon: Alert02Icon,
    title: "Слишком высокий первый шаг",
    description:
      "Иногда люди сразу целятся в роль, для которой пока не хватает практики, и из-за этого делают вывод, что переход в целом невозможен.",
  },
  {
    icon: UserGroupIcon,
    title: "Отсутствие итераций",
    description:
      "Без цикла «посмотрел рынок -> обновил подачу -> откликнулся -> скорректировал» переход остаётся размышлением, а не движением.",
  },
];
