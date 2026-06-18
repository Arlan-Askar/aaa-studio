import type { Metadata } from "next";
import "./globals.css";
import ScrollReveal from "./components/ScrollReveal";

export const metadata: Metadata = {
  title: "AAA Studio — разработка сайтов, Telegram-ботов и веб-сервисов",
  description:
    "Разрабатываю сайты, Telegram-боты и веб-сервисы под ключ. Founder-разработчик, автор SaaS-платформы TrustScan. Работаете напрямую со мной.",
  manifest: "/site.webmanifest",
};

export const viewport = {
  themeColor: "#5A45F2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        {children}
        {/* Запускает появление блоков .reveal при скролле (IntersectionObserver) */}
        <ScrollReveal />
      </body>
    </html>
  );
}
