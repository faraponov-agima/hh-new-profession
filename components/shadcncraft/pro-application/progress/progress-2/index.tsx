import {
  ProgressItem,
  ProgressItemContent,
  ProgressItemDescription,
  ProgressItemHeader,
  ProgressItemIndicator,
  ProgressItemSeparator,
  ProgressItemTitle,
} from "@/components/shadcncraft/pro-application/progress-item-1";

export function Progress2() {
  return (
    <div className="flex flex-col">
      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>1</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Выбрать роль, а не абстрактную мечту</ProgressItemTitle>
          <ProgressItemDescription>
            Сначала полезно сузить переход до 1-2 конкретных профессий и
            посмотреть реальные вакансии на hh.ru, чтобы понять задачи, уровень
            входа и требования рынка.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>2</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Собрать мост из прошлого опыта</ProgressItemTitle>
          <ProgressItemDescription>
            Не обнулять себя, а выписать переносимые навыки, сильные задачи,
            зрелость, ответственность и кейсы, которые уже работают в новой
            профессиональной логике.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>3</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Закрыть только критичные gaps</ProgressItemTitle>
          <ProgressItemDescription>
            Не пытаться выучить всё заранее. Достаточно увидеть, чего не хватает
            до первой целевой роли, и точечно закрыть это практикой, курсом,
            pet-проектом или стажировкой.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>4</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Идти короткими рыночными итерациями</ProgressItemTitle>
          <ProgressItemDescription>
            Обновить резюме, начать откликаться, смотреть реакцию рынка и
            корректировать подачу по факту, а не ждать момента, когда вы будто
            бы станете готовы на 100%.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>
    </div>
  );
}
