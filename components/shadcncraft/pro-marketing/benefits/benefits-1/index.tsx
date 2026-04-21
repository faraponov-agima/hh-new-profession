import {
  Activity01Icon,
  SearchFocusIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  FeatureStack,
  FeatureStackContent,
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
import { UIShowcase } from "@/components/shadcncraft/pro-marketing/ui-showcase";

export function Benefits1() {
  return (
    <section className="overflow-x-hidden py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading className="mx-auto w-full max-w-3xl md:items-center md:text-center">
          <SectionHeadingTagline>Типовые стоп-факторы</SectionHeadingTagline>
          <SectionHeadingTitle>
            Где переход в новую профессию чаще всего буксует
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Обычно дело не только в нехватке навыков. Чаще переход тормозит
            из-за размытых целей, неверной оценки своего прошлого опыта и слабой
            подачи на рынке.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex w-full flex-col gap-12 lg:gap-9">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid items-center gap-5 md:grid-cols-2 lg:gap-20 md:[&:nth-child(even)_[data-slot='feature-image']]:order-first md:[&:nth-child(even)_[data-slot='feature-image']]:justify-self-end"
            >
              <FeatureStack alignment="left" size="lg">
                <FeatureStackMedia variant="featured-circular">
                  <HugeiconsIcon icon={feature.icon} />
                </FeatureStackMedia>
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

              <div data-slot="feature-image" className="lg:py-5">
                <UIShowcase className="max-md:mx-auto md:w-[600px] lg:w-[800px]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="h-auto w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </UIShowcase>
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

const features: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
  items: string[];
  image: string;
}> = [
  {
    icon: SearchFocusIcon,
    title: "Цель выбрана слишком широко",
    description:
      "Фразы вроде «хочу в новую сферу» или «ищу что-то более интересное» не дают опоры для реального движения. Нужна не мечта вообще, а конкретная роль, которую можно проверить о рынок.",
    items: [
      "нет 1-2 понятных ролей, с которыми можно работать уже сейчас",
      "вакансии и требования рынка почти не изучены, поэтому выбор строится на ощущениях",
      "не видно, какие шаги действительно приблизят переход, а какие только создают суету",
    ],
    image: "/hh/object/object-1.jpg",
  },
  {
    icon: Activity01Icon,
    title: "Предыдущий опыт обнуляется зря",
    description:
      "Многие начинают рассказывать про переход так, будто всё прошлое больше не имеет значения. На деле именно прошлый опыт часто даёт сильнейшие аргументы для новой роли.",
    items: [
      "переносимые навыки не выписаны и не выделены отдельно",
      "кейсы, в которых уже были ответственность, аналитика, коммуникация или системность, теряются",
      "рынок видит новичка с нуля, хотя у вас уже есть зрелость и рабочая база",
    ],
    image: "/hh/lifestyle/lifestyle-5.jpg",
  },
  {
    icon: UserGroupIcon,
    title: "Резюме не объясняет логику перехода",
    description:
      "Даже если обучение идёт и мотивация сильная, рынок не обязан догадываться за вас. Работодателю нужно быстро понять, почему этот переход реалистичен и что вы уже можете принести.",
    items: [
      "заголовок и верхняя часть резюме всё ещё продают старую роль",
      "не хватает короткого объяснения, почему именно эта новая профессия вам подходит",
      "учебные проекты, практика и новые навыки не встроены в цельную карьерную историю",
    ],
    image: "/hh/object/object-3.jpg",
  },
];
