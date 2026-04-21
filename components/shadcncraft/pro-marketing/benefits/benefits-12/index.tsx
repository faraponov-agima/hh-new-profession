import {
  Analytics01Icon,
  FileSearchIcon,
  SearchFocusIcon,
  WorkflowCircle01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";
import {
  SubFeature,
  SubFeatureDescription,
  SubFeatureTitle,
} from "@/components/shadcncraft/pro-marketing/sub-feature";

export function Benefits12() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 px-5 lg:flex-row lg:gap-16 lg:px-8">
        <div className="w-full lg:max-w-xs">
          <SectionHeading>
            <SectionHeadingTitle>Чем здесь помогает hh.ru</SectionHeadingTitle>
          </SectionHeading>
        </div>

        <div className="grid w-full gap-5 md:grid-cols-2 lg:max-w-3xl lg:gap-9">
          {benefits.map((feature) => (
            <SubFeature key={feature.title}>
              <SubFeatureTitle>
                <HugeiconsIcon icon={feature.icon} />
                {feature.title}
              </SubFeatureTitle>
              <SubFeatureDescription className="text-pretty">
                {feature.description}
              </SubFeatureDescription>
            </SubFeature>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: SearchFocusIcon,
    title: "Показывает живой рынок",
    description:
      "Через вакансии на hh.ru легко увидеть, как называются роли, какие задачи в них входят и где для вас есть реалистичная точка входа уже сейчас.",
  },
  {
    icon: FileSearchIcon,
    title: "Помогает точнее собрать резюме",
    description:
      "Когда понятна целевая роль, проще переписать заголовок, блок «О себе» и опыт так, чтобы переход выглядел логичным, а не случайным прыжком.",
  },
  {
    icon: WorkflowCircle01Icon,
    title: "Собирает переход в короткие итерации",
    description:
      "Вы не готовитесь бесконечно, а двигаетесь шагами: смотрите требования, проверяете гипотезу, обновляете подачу, откликаетесь и корректируете следующий ход.",
  },
  {
    icon: Analytics01Icon,
    title: "Даёт опору для карьерной навигации",
    description:
      "Помимо вакансий, hh.ru помогает читать карьерные материалы, сверять ожидания рынка и принимать решение не вслепую, а на основе реальных сигналов.",
  },
] satisfies Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}>;
