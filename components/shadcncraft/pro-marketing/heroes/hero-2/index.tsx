import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AvatarStack } from "@/components/shadcncraft/pro-marketing/avatar-stack";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/page-heading";
import { TopNavigation5 } from "@/components/shadcncraft/pro-marketing/top-navigation/top-navigation-5";

export function Hero2() {
  return (
    <>
      <div className="sticky top-0 z-50">
        <TopNavigation5 />
      </div>

      <section className="relative isolate overflow-hidden py-12 lg:py-20">
        <BackgroundImage />

        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <PageHeading alignment="center" className="mx-auto w-full max-w-4xl py-10 lg:py-16">
            <PageHeadingTitle>
              Перейти в новую профессию можно спокойнее и понятнее
            </PageHeadingTitle>
            <PageHeadingBody className="max-w-2xl text-foreground/70">
              Выберите реалистичную роль, соберите мост из прошлого опыта и
              начните проверять себя о рынок без бесконечной подготовки.
            </PageHeadingBody>
            <PageHeadingActions className="justify-center">
              <Button
                render={<a href="/files/hh-new-profession-checklist.txt" download />}
                nativeButton={false}
              >
                Скачать чек-лист перехода
              </Button>
              <Button
                variant="outline"
                render={<a href="https://hh.ru/search/vacancy" />}
                nativeButton={false}
              >
                Смотреть вакансии на hh.ru
              </Button>
            </PageHeadingActions>

            <div className="flex flex-col items-center gap-2 pt-5 lg:pt-9">
              <AvatarStack size={40} overlapRatio={0.28}>
                {avatars.map((avatar) => (
                  <Avatar key={avatar}>
                    <AvatarImage src={avatar} />
                  </Avatar>
                ))}
              </AvatarStack>
              <span className="text-xs text-foreground/60">
                Истории перехода, роли для старта и рабочая схема на одном экране
              </span>
            </div>
          </PageHeading>
        </div>
      </section>
    </>
  );
}

function BackgroundImage() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden" aria-hidden="true">
      <img
        src="/hh/spotlight/spotlight-red-1.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.94))]" />
    </div>
  );
}

const avatars = [
  "/hh/portraits/portrait-1.jpg",
  "/hh/portraits/portrait-2.jpg",
  "/hh/portraits/portrait-3.jpg",
  "/hh/portraits/portrait-4.jpg",
  "/hh/portraits/portrait-5.jpg",
  "/hh/portraits/portrait-6.jpg",
];
