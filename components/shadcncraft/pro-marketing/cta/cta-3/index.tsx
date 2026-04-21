import { Button } from "@/components/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function CTA3() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-xl px-5 py-12 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[url('/hh/spotlight/spotlight-red-dark-1.jpg')] bg-cover bg-center bg-no-repeat"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/24" />

          <div className="relative z-10 flex flex-col gap-3">
            <SectionHeading alignment="center">
              <SectionHeadingTitle className="text-primary-foreground">
                Начните переход с одного понятного шага
              </SectionHeadingTitle>
              <SectionHeadingBody className="text-primary-foreground/90">
                Скачайте чек-лист, выберите 1-2 роли и проверьте, какой сценарий
                перехода можно запустить уже сейчас.
              </SectionHeadingBody>
            </SectionHeading>

            <div className="flex flex-col gap-3 md:flex-row md:justify-center">
              <Button
                className="bg-primary-foreground text-[var(--hh-brand-red)] hover:bg-primary-foreground/90"
                render={<a href="/files/hh-new-profession-checklist.txt" download />}
                nativeButton={false}
              >
                Скачать чек-лист
              </Button>
              <Button
                className="bg-muted-foreground text-muted hover:bg-muted-foreground/90"
                render={<a href="https://hh.ru/search/vacancy" />}
                nativeButton={false}
              >
                Смотреть вакансии
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
