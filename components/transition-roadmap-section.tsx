import { Progress2 } from "@/components/shadcncraft/pro-application/progress/progress-2";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function TransitionRoadmapSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:flex-row lg:justify-between lg:gap-16 lg:px-8">
        <div className="w-full max-w-3xl lg:max-w-sm">
          <SectionHeading className="items-start text-left">
            <SectionHeadingTagline>План перехода</SectionHeadingTagline>
            <SectionHeadingTitle>
              Не пытайтесь сменить профессию за один прыжок
            </SectionHeadingTitle>
            <SectionHeadingBody>
              Рабочий переход обычно собирается в четыре шага, роль, мост из
              прошлого опыта, точечные gaps и выход в рынок.
            </SectionHeadingBody>
          </SectionHeading>
        </div>

        <div className="w-full max-w-3xl rounded-xl border bg-card p-6 lg:p-8">
          <Progress2 />
        </div>
      </div>
    </section>
  );
}
