import Image from "next/image";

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

      <section className="py-12 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
          <PageHeading alignment="center" className="mx-auto w-full">
            <PageHeadingTagline>Новый карьерный маршрут с hh.ru</PageHeadingTagline>
            <PageHeadingTitle>
              Как перейти в новую профессию и не потеряться по дороге
            </PageHeadingTitle>
            <PageHeadingBody>
              Смена профессии редко происходит в один клик. Сначала нужно понять,
              куда переходить, какие навыки уже можно перенести, что подтянуть и
              как выйти на рынок без ощущения, что вы начинаете с нуля. Этот
              лендинг показывает, как hh.ru помогает собрать такой переход в
              понятный план.
            </PageHeadingBody>
            <PageHeadingActions>
              <Button
                render={<a href="/files/hh-new-profession-checklist.txt" download />}
              >
                Скачать чек-лист перехода
              </Button>
              <Button variant="outline" render={<a href="#guide" />}>
                Посмотреть план перехода
              </Button>
            </PageHeadingActions>
          </PageHeading>

          <div className="relative aspect-[5/3] w-full overflow-hidden rounded-xl bg-muted">
            <Image
              src="/hh/lifestyle/lifestyle-4.jpg"
              alt="Специалист планирует переход в новую профессию"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
