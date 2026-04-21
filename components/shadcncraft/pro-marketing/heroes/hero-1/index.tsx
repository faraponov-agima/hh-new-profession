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
            <PageHeadingTagline className="border-white/20 bg-white/10 text-white backdrop-blur-sm">
              Карьерный переход с hh.ru
            </PageHeadingTagline>
            <PageHeadingTitle className="text-white">
              Перейти в новую профессию можно без ощущения, что вы начинаете с нуля
            </PageHeadingTitle>
            <PageHeadingBody className="text-white/78">
              Сначала нужно выбрать реалистичную роль, увидеть переносимые
              навыки и сделать первый осмысленный шаг в рынок. hh.ru помогает
              собрать этот переход в понятный план.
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
