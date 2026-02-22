import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "АЕОН аніме",
  description: "Сайт для перегляду аніме українською мовою.",
  openGraph: {
    title: "АЕОН аніме",
    description: "Дивіться популярне аніме українською.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <AppProviders>
          <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-50">
            <Navbar />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
            <Footer />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
