import {
  Metric,
  MetricActionButton,
  MetricLabel,
  MetricSubLabel,
} from "@/components/shadcncraft/pro-marketing/metric";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Metrics7() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTitle>Что будет на выходе</SectionHeadingTitle>
          <SectionHeadingBody>
            После такой сборки переход перестаёт быть абстрактной мечтой. У вас
            появляется понятная цель, рабочая подача и ближайшие шаги, которые
            реально ведут к первой новой роли.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid justify-center gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          <Metric size="lg" alignment="center">
            <MetricLabel>Целевая роль</MetricLabel>
            <MetricSubLabel>
              1-2 понятных направления, которые можно проверить о рынок по
              вакансиям, а не держать в голове как абстрактную мечту.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#guide" />}>
              Посмотреть план
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Переносимые навыки</MetricLabel>
            <MetricSubLabel>
              Понимание, что вы идёте не с пустого места, а приносите в новую
              профессию уже накопленные сильные стороны.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#mistakes" />}>
              Найти опору
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Рыночное резюме</MetricLabel>
            <MetricSubLabel>
              Новая версия резюме и подачи, где переход объяснён ясно, а опыт,
              обучение и мотивация собраны в одну историю.
            </MetricSubLabel>
            <MetricActionButton render={<a href="https://hh.ru/applicant/resumes" />}>
              Подготовить резюме
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Следующий шаг</MetricLabel>
            <MetricSubLabel>
              Чек-лист и живой рынок вакансий, чтобы не зависнуть в подготовке, а
              перейти к реальным действиям уже сейчас.
            </MetricSubLabel>
            <MetricActionButton
              render={<a href="/files/hh-new-profession-checklist.txt" download />}
            >
              Скачать чек-лист
            </MetricActionButton>
          </Metric>
        </div>
      </div>
    </section>
  );
}
