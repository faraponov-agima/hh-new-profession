import {
  ProductCategoryCard,
  ProductCategoryCardContent,
  ProductCategoryCardDescription,
  ProductCategoryCardImage,
  ProductCategoryCardOverlay,
  ProductCategoryCardTitle,
} from "@/components/shadcncraft/pro-ecommerce/product-category-card-1";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function ProductCategory1() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>План перехода</SectionHeadingTagline>
          <SectionHeadingTitle>
            Три шага, которые помогают перейти без лишнего хаоса
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Когда профессия меняется, важно не пытаться сделать всё сразу.
            Рабочий путь обычно собирается из трёх опор: выбрать цель,
            переупаковать прошлый опыт и выйти на рынок короткими циклами.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-3 md:gap-9">
          {categories.map((category) => (
            <a key={category.title} href={category.href} className="flex">
              <ProductCategoryCard className="min-h-[420px] w-full">
                <ProductCategoryCardImage src={category.image} alt={category.title} />
                <ProductCategoryCardOverlay />
                <ProductCategoryCardContent>
                  <ProductCategoryCardTitle>{category.title}</ProductCategoryCardTitle>
                  <ProductCategoryCardDescription>
                    {category.description}
                  </ProductCategoryCardDescription>
                </ProductCategoryCardContent>
              </ProductCategoryCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const categories = [
  {
    title: "Выбрать реалистичную роль",
    description:
      "Смотреть не на абстрактное «хочу в новую сферу», а на реальные вакансии, задачи, уровень входа и ожидания рынка на hh.ru.",
    image: "/hh/lifestyle/lifestyle-5.jpg",
    href: "#examples",
  },
  {
    title: "Собрать мост из прошлого опыта",
    description:
      "Выделить переносимые навыки, достижения, обучение и мотивацию так, чтобы переход выглядел логично и честно для работодателя.",
    image: "/hh/lifestyle/lifestyle-3.jpg",
    href: "#mistakes",
  },
  {
    title: "Выйти на рынок короткими итерациями",
    description:
      "Обновить резюме, следить за вакансиями, откликаться, собирать обратную связь и не застревать в бесконечной подготовке.",
    image: "/hh/object/object-2.jpg",
    href: "#download",
  },
];
