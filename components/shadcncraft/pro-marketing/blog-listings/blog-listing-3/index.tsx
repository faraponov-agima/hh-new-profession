import { Button } from "@/components/ui/button";
import { BlogListingCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-card-2";
import { BlogListingFeaturedCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-featured-card-2";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function BlogListing3() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Как помогает hh.ru</SectionHeadingTagline>
          <SectionHeadingTitle>
            Что можно сделать через hh.ru уже на старте перехода
          </SectionHeadingTitle>
          <SectionHeadingBody>
            hh.ru полезен не только в момент отклика. Через него удобно понять
            рынок, проверить гипотезу о новой роли, собрать более точную подачу
            и идти короткими итерациями, а не готовиться вечно.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-5 lg:gap-9">
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
            {blogListings.map((blogListing) => {
              if (blogListing.featured) {
                return (
                  <div className="col-span-full" key={blogListing.id}>
                    <BlogListingFeaturedCard2
                      category={blogListing.category}
                      title={blogListing.title}
                      body={blogListing.body}
                      imageSrc={blogListing.imageSrc}
                      readTime={blogListing.readTime}
                      date={blogListing.date}
                      authorName={blogListing.authorName}
                      authorImageSrc={blogListing.authorImageSrc}
                    />
                  </div>
                );
              }

              return (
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
              );
            })}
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
    title: "Понять рынок по реальным вакансиям, а не по ощущениям",
    body:
      "Смотрите живые требования, уровень входа, названия ролей и типовые задачи. Это помогает сузить выбор и выбрать переход, который можно проверить об рынок уже сейчас.",
    category: "Исследование рынка",
    imageSrc: "/hh/spotlight/spotlight-red-dark-1.jpg",
    readTime: "3 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-1.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Собрать новую версию резюме без обнуления прошлого опыта",
    body:
      "Обновите заголовок, верхнюю часть резюме и акценты в опыте так, чтобы работодатель видел не резкий разрыв, а понятный карьерный мост в новую роль.",
    category: "Резюме",
    imageSrc: "/hh/lifestyle/lifestyle-1.jpg",
    readTime: "4 мин",
    date: "Апрель 2026",
    authorName: "Команда hh.ru",
    authorImageSrc: "/hh/portraits/portrait-2.jpg",
    featured: false,
  },
  {
    id: 3,
    title: "Увидеть gaps до первой целевой роли",
    body:
      "Сравните свой текущий профиль с вакансиями и быстро поймите, где нужен курс, где хватит практики, а где уже можно идти в отклики без долгой паузы.",
    category: "Навыки",
    imageSrc: "/hh/object/object-1.jpg",
    readTime: "5 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-3.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Идти короткими циклами: искать, откликаться, корректировать",
    body:
      "Не ждать идеальной готовности. Смотреть рынок, отправлять первые отклики, отслеживать реакцию и улучшать подачу по мере движения, а не до него.",
    category: "Стратегия перехода",
    imageSrc: "/hh/lifestyle/lifestyle-5.jpg",
    readTime: "4 мин",
    date: "Апрель 2026",
    authorName: "Эксперты hh.ru",
    authorImageSrc: "/hh/portraits/portrait-4.jpg",
    featured: false,
  },
];
