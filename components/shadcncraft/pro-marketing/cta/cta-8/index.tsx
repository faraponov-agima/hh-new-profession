import { Button } from "@/components/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function CTA8() {
  return (
    <section className="bg-secondary py-12 lg:bg-transparent lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex w-full flex-col gap-12 bg-secondary px-5 lg:flex-row lg:items-stretch lg:gap-16 lg:rounded-xl lg:px-8">
          <div className="flex w-full flex-col items-start gap-6 lg:w-1/2 lg:px-10 lg:py-8">
            <SectionHeading>
              <SectionHeadingTitle>
                Соберите свой переход в новую профессию в понятный план
              </SectionHeadingTitle>
              <SectionHeadingBody>
                Возьмите чек-лист, выберите 1-2 реальные роли, посмотрите
                вакансии на hh.ru и проверьте, какой маршрут можно начать уже в
                ближайшие недели, без лишней драматизации и бесконечной
                подготовки.
              </SectionHeadingBody>
            </SectionHeading>

            <div className="flex w-full flex-col gap-2.5 md:flex-row">
              <Button
                render={<a href="/files/hh-new-profession-checklist.txt" download />}
                nativeButton={false}
              >
                Скачать чек-лист
              </Button>
              <Button
                variant="outline"
                render={<a href="https://hh.ru/search/vacancy" />}
                nativeButton={false}
              >
                Смотреть вакансии
              </Button>
            </div>
          </div>

          <div className="flex w-full pb-12 lg:w-1/2 lg:py-0">
            <div className="relative min-h-[320px] w-full overflow-hidden lg:h-full">
              <img
                src="/hh/lifestyle/lifestyle-2.jpg"
                alt="Карьерный переход и поиск новой профессии"
                className="pointer-events-none h-full w-full object-cover select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
