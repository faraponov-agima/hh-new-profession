import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Переход в новую профессию | hh.ru",
  description:
    "Демо-лендинг hh.ru о том, как выбрать новое направление, собрать реалистичный план перехода и использовать hh.ru как помощника на каждом этапе.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning className="antialiased">
      <body>{children}</body>
    </html>
  );
}
