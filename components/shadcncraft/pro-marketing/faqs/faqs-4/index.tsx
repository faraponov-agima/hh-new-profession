import {
  AlertCircleIcon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
  answer: string;
  question: string;
};

type FaqGroup = {
  defaultValue?: string;
  icon: IconSvgElement;
  items: FaqItem[];
  title: string;
};

export function Faqs4() {
  return (
    <section className="py-6 lg:py-20">
      <div className="mx-auto flex w-full max-w-[672px] flex-col gap-12 px-5 lg:gap-16 lg:px-0">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-base font-medium text-primary">FAQ</p>
          <h2 className="text-4xl font-medium tracking-[-0.025em] text-foreground lg:text-5xl lg:leading-none">
            Частые вопросы о переходе в новую профессию
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {faqGroups.map((group) => (
            <FaqGroupCard key={group.title} {...group} />
          ))}

          <p className="text-center text-base font-medium text-foreground">
            Хотите не распыляться на старте?{" "}
            <a
              href="/files/hh-new-profession-checklist.txt"
              download
              className="text-muted-foreground"
            >
              Скачайте чек-лист перехода.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function FaqGroupCard({ defaultValue, icon, items, title }: FaqGroup) {
  return (
    <div className="rounded-[14px] bg-muted px-5 py-5 lg:px-6 lg:py-6">
      <div className="mb-2.5 flex items-center gap-2.5">
        <HugeiconsIcon
          icon={icon}
          size={20}
          strokeWidth={1.8}
          className="shrink-0 text-foreground"
        />
        <p className="text-lg font-medium text-foreground">{title}</p>
      </div>

      <Accordion
        defaultValue={defaultValue ? [defaultValue] : undefined}
        className="rounded-none border-0 bg-transparent"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            className="border-border/80 data-open:bg-transparent"
          >
            <AccordionTrigger className="px-0 py-2.5 text-sm font-medium hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="-mx-4 pb-0 text-sm text-foreground/90">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

const faqGroups: FaqGroup[] = [
  {
    title: "Старт",
    icon: AlertCircleIcon,
    defaultValue: "С чего начать, если хочется всё поменять?",
    items: [
      {
        question: "С чего начать, если хочется всё поменять?",
        answer:
          "Не с увольнения и не с бесконечных курсов. Сначала сузьте выбор до 1-2 ролей, посмотрите реальные вакансии на hh.ru и сравните их со своим текущим опытом. Это даёт опору и убирает лишний хаос.",
      },
      {
        question: "Нужно ли сначала пройти большое обучение?",
        answer:
          "Не всегда. Иногда для первой целевой роли достаточно закрыть 20-30% gap, собрать пару учебных кейсов и по-новому упаковать то, что у вас уже есть. Лучше двигаться от требований вакансий, а не от абстрактной программы «на всякий случай».",
      },
      {
        question: "Можно ли перейти в новую профессию без опыта?",
        answer:
          "Часто да, если правильно показать переносимые навыки, обучение, практику и мотивацию. Работодатель смотрит не только на формальный стаж, но и на то, насколько убедительно вы собрали свой переход.",
      },
      {
        question: "Как понять, какая роль мне действительно подходит?",
        answer:
          "Полезно смотреть не только на название профессии, но и на тип задач, формат работы, уровень входа и свои сильные стороны. Вакансии на hh.ru помогают быстро увидеть, где у вас уже есть опора, а где разрыв пока слишком большой.",
      },
    ],
  },
  {
    title: "Поиск и отклик",
    icon: CreditCardIcon,
    items: [
      {
        question: "Что писать в резюме, если опыт из другой сферы?",
        answer:
          "Верхняя часть резюме должна объяснять новую цель, а опыт ниже должен показывать переносимые навыки, достижения и релевантные задачи. Важно не скрывать прошлую сферу, а перевести её на язык новой роли.",
      },
      {
        question: "Нужны ли учебные проекты и портфолио?",
        answer:
          "Если новая профессия это предполагает, да. Но важнее не количество, а связка: чему вы научились, что сделали руками и как это усиливает вашу заявку. Даже 1-2 качественных кейса могут работать лучше длинного списка курсов.",
      },
      {
        question: "Стоит ли откликаться, если я подхожу не на 100%?",
        answer:
          "Да, если вы закрываете ключевую часть требований и понимаете, как объяснить разницу между текущим уровнем и ролью. Идеальное совпадение бывает редко, а рынок лучше считывать через реальные отклики, а не только через подготовку.",
      },
      {
        question: "Чем hh.ru может помочь кроме поиска вакансий?",
        answer:
          "Через hh.ru удобно исследовать рынок, отслеживать требования по ролям, собирать резюме, понимать уровень зарплатных ожиданий и использовать карьерные материалы как опору для следующего шага.",
      },
    ],
  },
];
