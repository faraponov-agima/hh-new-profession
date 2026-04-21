import {
  Analytics01Icon,
  ArrowUpBigIcon,
  SearchFocusIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  FeatureStack,
  FeatureStackDescription,
  FeatureStackHeader,
  FeatureStackMedia,
  FeatureStackTitle,
} from "@/components/shadcncraft/pro-marketing/feature-stack";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits5() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Кому это нужно</SectionHeadingTagline>
          <SectionHeadingTitle>
            Четыре ситуации, когда переход уже назрел
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Если хотя бы одна из них звучит знакомо, значит пора собирать не
            мечту, а рабочий следующий шаг.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid justify-center gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          {features.map((feature) => (
            <FeatureStack key={feature.title}>
              <FeatureStackMedia variant="featured-circular">
                <HugeiconsIcon icon={feature.icon} />
              </FeatureStackMedia>
              <FeatureStackHeader>
                <FeatureStackTitle>{feature.title}</FeatureStackTitle>
                <FeatureStackDescription>{feature.description}</FeatureStackDescription>
              </FeatureStackHeader>
            </FeatureStack>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: SearchFocusIcon,
    title: "Работа больше не драйвит",
    description:
      "Хочется сменить траекторию, но пока нет ясной роли, которую можно проверить о рынок.",
  },
  {
    icon: ArrowUpBigIcon,
    title: "Хочется расти в сторону",
    description:
      "Важно найти новый вектор, где прошлый опыт станет опорой, а не помехой.",
  },
  {
    icon: UserGroupIcon,
    title: "Учитесь, но не выходите в рынок",
    description:
      "Подготовка идёт, но до откликов и реальных разговоров с рынком дело пока не доходит.",
  },
  {
    icon: Analytics01Icon,
    title: "Отклики есть, ясности нет",
    description:
      "Пока непонятно, что не срабатывает, роль, подача, уровень входа или ожидания от себя.",
  },
] satisfies Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}>;
