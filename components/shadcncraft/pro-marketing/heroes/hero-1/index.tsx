import { Button } from "@/components/ui/button";
import { TopNavigation5 } from "@/components/shadcncraft/pro-marketing/top-navigation/top-navigation-5";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/page-heading";

export function Hero1() {
  return (
    <>
      <div className="sticky top-0 z-50">
        <TopNavigation5 />
      </div>

      <section className="relative isolate h-[620px] w-full bg-[url('/hh/lifestyle/lifestyle-4.jpg')] bg-cover bg-center bg-no-repeat py-12 md:h-[720px] lg:h-[820px] lg:py-20">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-2/3 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 lg:px-8">
          <PageHeading className="max-w-3xl">
            <PageHeadingTagline className="text-white/80">
              Карьерный переход с hh.ru
            </PageHeadingTagline>
            <PageHeadingTitle className="text-white">
              Новая профессия не начинается с нуля, она начинается с понятного следующего шага
            </PageHeadingTitle>
            <PageHeadingBody className="text-white/78">
              Чтобы перейти в новую роль, не обязательно стирать прошлый опыт и
              собирать идеальную версию себя годами. Гораздо важнее выбрать
              реалистичную цель, увидеть переносимые навыки и начать двигаться по
              рынку короткими осмысленными итерациями. hh.ru помогает собрать
              такой маршрут без лишнего хаоса.
            </PageHeadingBody>
            <PageHeadingActions>
              <Button
                className="bg-white text-black hover:bg-white/90"
                render={<a href="/files/hh-new-profession-checklist.txt" download />}
                nativeButton={false}
              >
                Скачать чек-лист перехода
              </Button>
              <Button
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                render={<a href="https://hh.ru/search/vacancy" />}
                nativeButton={false}
              >
                Смотреть вакансии на hh.ru
              </Button>
            </PageHeadingActions>
          </PageHeading>
        </div>
      </section>
    </>
  );
}
