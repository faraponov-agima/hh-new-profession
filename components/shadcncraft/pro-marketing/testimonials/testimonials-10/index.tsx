import { Card } from "@/components/ui/card";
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

export function Testimonials10() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Истории перехода</SectionHeadingTagline>
          <SectionHeadingTitle>Три знакомых сценария перехода</SectionHeadingTitle>
          <SectionHeadingBody>
            Короткие истории о том, как переход обычно собирается в жизни.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group gap-10 bg-secondary p-8">
              <blockquote className="text-base font-medium text-pretty text-foreground">
                “{testimonial.quote}”
              </blockquote>

              <ProfileCard className="mt-auto justify-between">
                <ProfileCardDetails name={testimonial.name} body={testimonial.role} />
                <ProfileCardAvatar src={testimonial.imageSrc} name={testimonial.name} />
              </ProfileCard>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    id: 1,
    quote:
      "Стало легче только когда я сузила выбор до двух ролей и посмотрела реальные вакансии.",
    name: "Марина",
    role: "админка -> project / operations",
    imageSrc: "/hh/portraits/portrait-1.jpg",
  },
  {
    id: 2,
    quote:
      "Самый сильный сдвиг случился, когда я перестал обнулять прошлый опыт.",
    name: "Илья",
    role: "сервис -> customer success",
    imageSrc: "/hh/portraits/portrait-2.jpg",
  },
  {
    id: 3,
    quote:
      "Когда я начала смотреть на отклики как на обратную связь, переход стал реальным процессом.",
    name: "Олеся",
    role: "смежная роль -> digital",
    imageSrc: "/hh/portraits/portrait-3.jpg",
  },
];
