import { Button } from "@/components/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function CTA1() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 lg:px-8">
        <SectionHeading alignment="center">
          <SectionHeadingTitle>
            Скачайте чек-лист перехода и соберите свой маршрут на ближайшие 30 дней
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Внутри вопросы, которые помогают выбрать роль, увидеть переносимые
            навыки, честно оценить gaps и перейти от размышлений к первым
            откликам на hh.ru.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-3 md:flex-row md:justify-center">
          <Button variant="secondary" render={<a href="https://hh.ru/search/vacancy" />}>
            Посмотреть вакансии
          </Button>
          <Button
            render={<a href="/files/hh-new-profession-checklist.txt" download />}
          >
            Скачать чек-лист
          </Button>
        </div>
      </div>
    </section>
  );
}
