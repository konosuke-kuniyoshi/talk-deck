import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { I18nProvider } from "./lib/i18n";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "トークデッキ",
  description: "会話が弾むトークテーマカードゲーム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans bg-gray-50 min-h-screen flex flex-col`}>
        <I18nProvider>
          <div className="sticky top-0 z-[100] h-14 border-b border-slate-200/70 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-full max-w-5xl items-center justify-end px-4 sm:px-6">
              <LanguageSwitcher />
            </div>
          </div>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
