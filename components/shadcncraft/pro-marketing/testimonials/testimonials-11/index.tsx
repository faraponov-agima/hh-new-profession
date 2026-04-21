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
          <SectionHeadingTitle>Три типовых сценария, в которых люди обычно узнают себя</SectionHeadingTitle>
          <SectionHeadingBody>
            Это не кейсы с обещанием мгновенного успеха, а более честные
            истории о том, как карьерный переход обычно собирается в жизни: через
            постепенную ясность, переносимый опыт и короткие рабочие шаги.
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
      "Я долго говорила, что хочу «в новую сферу», но реально стало легче только когда сузила выбор до двух ролей и посмотрела вакансии. До этого переход жил только в голове.",
    name: "Марина",
    role: "из административной роли в project / operations",
    imageSrc: "/hh/portraits/portrait-1.jpg",
  },
  {
    id: 2,
    quote:
      "Самый сильный сдвиг случился, когда я перестал обнулять свой прошлый опыт. Оказалось, что аналитика, коммуникация и ответственность уже переводятся на язык новой роли.",
    name: "Илья",
    role: "из клиентского сервиса в customer success",
    imageSrc: "/hh/portraits/portrait-2.jpg",
  },
  {
    id: 3,
    quote:
      "Я слишком долго готовилась и всё откладывала. Когда начала смотреть на отклики как на способ получить обратную связь от рынка, переход наконец стал реальным процессом, а не бесконечной подготовкой.",
    name: "Олеся",
    role: "из смежной функции в digital-маркетинг",
    imageSrc: "/hh/portraits/portrait-3.jpg",
  },
];
