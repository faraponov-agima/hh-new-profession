import { Button } from "@/components/ui/button";
import { BlogListingCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-card-2";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function BlogListing4() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Куда часто переходят</SectionHeadingTagline>
          <SectionHeadingTitle>
            Несколько реальных направлений, с которых часто начинают новый карьерный маршрут
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Это не исчерпывающий список, а скорее карта первых проверяемых
            гипотез. Смысл не в том, чтобы выбрать «идеальную профессию», а в том,
            чтобы найти роль, где ваши навыки уже могут дать точку входа.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-5 lg:gap-9">
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-9">
            {blogListings.map((blogListing) => (
              <BlogListingCard2
                key={blogListing.id}
                title={blogListing.title}
                body={blogListing.body}
                category={blogListing.category}
                imageSrc={blogListing.imageSrc}
                readTime={blogListing.readTime}
                date={blogListing.date}
                authorName={blogListing.authorName}
                authorImageSrc={blogListing.authorImageSrc}
              />
            ))}
          </div>

          <Button
            variant="outline"
            className="self-center max-sm:w-full"
            render={<a href="https://hh.ru/search/vacancy" />}
            nativeButton={false}
          >
            Открыть вакансии на hh.ru
          </Button>
        </div>
      </div>
    </section>
  );
}

const blogListings = [
  {
    id: 1,
    title: "Аналитика и работа с данными",
    body: "Подходит тем, у кого уже есть системность, внимание к деталям, опыт работы с таблицами, отчётами или бизнес-логикой.",
    category: "Направление",
    imageSrc: "/hh/lifestyle/lifestyle-2.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-5.jpg",
  },
  {
    id: 2,
    title: "Координация проектов и operations",
    body: "Хорошо ложится на опыт людей, которые умеют держать процессы, сроки, коммуникацию и не теряются в многозадачности.",
    category: "Направление",
    imageSrc: "/hh/spotlight/spotlight-red-1.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Команда hh.ru",
    authorImageSrc: "/hh/portraits/portrait-6.jpg",
  },
  {
    id: 3,
    title: "HR, рекрутинг и people-направления",
    body: "Естественный переход для тех, кто силён в коммуникации, интервью, оценке людей, организации и умеет держать много диалогов одновременно.",
    category: "Направление",
    imageSrc: "/hh/object/object-2.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Эксперты hh.ru",
    authorImageSrc: "/hh/portraits/portrait-1.jpg",
  },
  {
    id: 4,
    title: "Customer success и аккаунтинг",
    body: "Подходит тем, кто уже умеет работать с клиентами, ожиданиями, сервисом и долгими отношениями, но хочет перейти в более структурную роль.",
    category: "Направление",
    imageSrc: "/hh/lifestyle/lifestyle-3.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Команда развития",
    authorImageSrc: "/hh/portraits/portrait-2.jpg",
  },
  {
    id: 5,
    title: "Маркетинг, CRM и digital-специализации",
    body: "Частый маршрут для тех, кто хочет перейти в роли, где важны гипотезы, контент, аналитика, сегментация и работа с воронкой.",
    category: "Направление",
    imageSrc: "/hh/object/object-3.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Карьерная редакция",
    authorImageSrc: "/hh/portraits/portrait-3.jpg",
  },
  {
    id: 6,
    title: "Тестирование и quality assurance",
    body: "Реалистичная точка входа для внимательных, аккуратных людей с сильной логикой, которым близка работа с качеством цифрового продукта.",
    category: "Направление",
    imageSrc: "/hh/lifestyle/lifestyle-4.jpg",
    readTime: "Стартовый трек",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-4.jpg",
  },
];
