import { LuQuote } from "react-icons/lu";

import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardDetails,
} from "@/components/shadcncraft/pro-marketing/profile-card";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Testimonial11() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Истории перехода</SectionHeadingTagline>
          <SectionHeadingTitle>Три знакомых сценария перехода</SectionHeadingTitle>
          <SectionHeadingBody>
            Короткие истории о том, как переход обычно собирается в жизни, а не
            в идеальном кейсе.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group flex flex-col gap-6 rounded-lg border bg-card p-6"
            >
              <LuQuote className="size-6 rotate-180 text-muted-foreground transition-colors group-hover:text-foreground" />
              <blockquote className="text-lg font-medium text-pretty text-foreground">
                {testimonial.quote}
              </blockquote>
              <LuQuote className="size-6 self-end text-muted-foreground transition-colors group-hover:text-foreground" />
              <ProfileCard className="mt-auto">
                <ProfileCardAvatar src={testimonial.imageSrc} name={testimonial.name} />
                <ProfileCardDetails name={testimonial.name} body={testimonial.role} />
              </ProfileCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonialsData = [
  {
    id: 1,
    quote:
      "Стало легче только когда я сузила выбор до двух ролей и посмотрела реальные вакансии. До этого переход жил только в голове.",
    name: "Марина",
    role: "админка -> project / operations",
    imageSrc: "/hh/portraits/portrait-1.jpg",
  },
  {
    id: 2,
    quote:
      "Самый сильный сдвиг случился, когда я перестал обнулять прошлый опыт. Он уже переводился на язык новой роли.",
    name: "Илья",
    role: "сервис -> customer success",
    imageSrc: "/hh/portraits/portrait-2.jpg",
  },
  {
    id: 3,
    quote:
      "Когда я стала смотреть на отклики как на обратную связь от рынка, переход наконец стал процессом, а не бесконечной подготовкой.",
    name: "Олеся",
    role: "смежная роль -> digital",
    imageSrc: "/hh/portraits/portrait-3.jpg",
  },
];
