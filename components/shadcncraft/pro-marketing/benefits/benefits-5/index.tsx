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
          <SectionHeadingTagline>Кому это особенно нужно</SectionHeadingTagline>
          <SectionHeadingTitle>
            Не всем нужен резкий разворот, но многим нужен более точный следующий шаг
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Этот лендинг особенно полезен тем, кто уже чувствует желание сменить
            профессиональную траекторию, но пока не понял, как превратить это из
            внутреннего импульса в рабочий план.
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
    title: "Текущая роль перестала драйвить",
    description:
      "Вы уже не хотите просто терпеть текущую профессию, но пока не сузили выбор до реальной новой роли, которую можно проверить о рынок.",
  },
  {
    icon: ArrowUpBigIcon,
    title: "Хочется расти в сторону, а не по старой прямой",
    description:
      "Вы не обязательно начинаете с нуля, скорее ищете новый вектор, в котором можно использовать опыт, зрелость и уже развитые сильные стороны.",
  },
  {
    icon: UserGroupIcon,
    title: "Учитесь новому, но не выходите в рынок",
    description:
      "Курсы, практика и материалы уже есть, но всё ещё не хватает структуры, чтобы превратить подготовку в реальные отклики и диалоги с работодателями.",
  },
  {
    icon: Analytics01Icon,
    title: "Отклики есть, а ясности мало",
    description:
      "Вы уже пробуете откликаться, но пока не понимаете, что именно не срабатывает: выбор роли, подача опыта, уровень входа или ожидания от себя.",
  },
] satisfies Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}>;
