import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  FeatureStack,
  FeatureStackContent,
  FeatureStackDescription,
  FeatureStackHeader,
  FeatureStackTitle,
} from "@/components/shadcncraft/pro-marketing/feature-stack";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits3() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:gap-16">
        <div className="px-5 lg:px-8">
          <SectionHeading className="mx-auto w-full max-w-3xl md:items-center md:text-center">
            <SectionHeadingTagline>Для кого это особенно полезно</SectionHeadingTagline>
            <SectionHeadingTitle>
              Три ситуации, когда тема новой профессии становится срочной
            </SectionHeadingTitle>
            <SectionHeadingBody>
              Переход в новую роль может начинаться по-разному, но почти всегда в
              какой-то момент появляется один и тот же вопрос: как перестать
              метаться и собрать внятный маршрут. Обычно люди узнают себя в одном
              из этих сценариев.
            </SectionHeadingBody>
          </SectionHeading>
        </div>

        <div className="flex w-full flex-col gap-5 md:px-5 lg:gap-9 lg:px-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid items-center bg-muted md:grid-cols-2 md:[&:nth-child(even)_[data-slot='feature-image']]:order-first"
            >
              <div data-slot="feature-data" className="px-5 py-12 lg:px-8">
                <FeatureStack alignment="left" size="lg">
                  <FeatureStackHeader>
                    <FeatureStackTitle>{feature.title}</FeatureStackTitle>
                    <FeatureStackDescription>{feature.description}</FeatureStackDescription>
                  </FeatureStackHeader>

                  <FeatureStackContent>
                    <ul className="flex flex-col gap-3">
                      {feature.items.map((item) => (
                        <ListItem key={item}>{item}</ListItem>
                      ))}
                    </ul>
                  </FeatureStackContent>
                </FeatureStack>
              </div>

              <div
                data-slot="feature-image"
                className="relative aspect-square size-full overflow-hidden"
              >
                <img
                  src={feature.image}
                  className="size-full object-cover"
                  alt={feature.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <HugeiconsIcon icon={Tick02Icon} className="mt-1 size-5 shrink-0 text-primary" />
      <span className="text-lg text-foreground">{children}</span>
    </li>
  );
}

const features = [
  {
    title: "Хочется сменить сферу, но цель пока размыта",
    description:
      "Есть ощущение, что текущая профессия больше не подходит, но новое направление пока звучит слишком широко. Нужен не общий порыв, а понятная точка входа.",
    items: [
      "сузить выбор до 1-2 реальных ролей вместо абстрактного «хочу в новую сферу»",
      "посмотреть вакансии на hh.ru и понять, что именно требует рынок",
      "оценить, где переход реалистичен уже сейчас, а где нужен зазор на развитие",
    ],
    image: "/hh/lifestyle/lifestyle-2.jpg",
  },
  {
    title: "Учитесь новому, но не понимаете, как показать себя рынку",
    description:
      "Курсы, практика или самостоятельное обучение уже идут, но остаётся вопрос, как собрать всё это в убедительную историю для работодателя и не потерять прошлый опыт.",
    items: [
      "вытащить переносимые навыки из прошлой работы, а не обнулять себя",
      "объяснить логику перехода в блоке «О себе» и в верхней части резюме",
      "добавить учебные проекты, кейсы и мотивацию так, чтобы они усиливали подачу",
    ],
    image: "/hh/lifestyle/lifestyle-3.jpg",
  },
  {
    title: "Откликаетесь, но переход пока не складывается",
    description:
      "Первые шаги уже есть, но рынок не считывает вас так, как хотелось бы. Значит, дело не только в навыках, но и в выборе роли, подаче и последовательности действий.",
    items: [
      "проверить, не слишком ли общий у вас заголовок и верх резюме",
      "сопоставить свой профиль с конкретными вакансиями, а не с идеальной ролью",
      "перевести переход из режима хаотичных откликов в понятные короткие итерации",
    ],
    image: "/hh/lifestyle/lifestyle-5.jpg",
  },
];
