"use client";

import { AlertCircleIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function Banner10() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside
      role="banner"
      aria-label="Контекстный баннер"
      className="w-full bg-muted py-4 text-muted-foreground"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-row items-start justify-between gap-5 lg:items-center lg:gap-9">
          <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
            <div className="flex items-start gap-1">
              <HugeiconsIcon
                icon={AlertCircleIcon}
                className="mt-1 size-4 shrink-0 text-foreground"
              />

              <p className="text-pretty">
                <span className="font-semibold">Важный сдвиг: </span>
                переход в новую профессию чаще тормозит не нехватка мотивации, а
                размытая цель и отсутствие связи между прошлым опытом и новой
                ролью. <a href="#roadmap" className="underline">Посмотреть рабочую схему перехода</a>
              </p>
            </div>
          </div>

          <Button
            size="icon-sm"
            className="size-6 shrink-0 max-lg:-mt-1 max-lg:-mr-1"
            variant="ghost"
            onClick={() => setIsVisible(false)}
            aria-label="Закрыть баннер"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} />
          </Button>
        </div>
      </div>
    </aside>
  );
}
