import { NextIntlClientProvider, hasLocale } from "next-intl";

import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import localFont from "next/font/local";
import NextTopLoader from "nextjs-toploader";
import { ToastContainer } from "react-toastify";
import { StoreProvider } from "@/core/providers/store.provider";
import Header from "@/ui/containers/Header";
import Footer from "@/ui/containers/Footer";
import { ReactQueryProvider } from "./careers/react_rquery_provider";

const inter = localFont({
  src: "../../../data/assets/fonts/Inter/static/regular.ttf",
  // variable: "--font-inter",
  // display: "swap",
});

export default async function MainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(routing.locales, lang)) {
    notFound();
  }
  return (
    <html lang={lang}>
      <body
        className={`${inter.className} antialiased vsc-initialized`}
        cz-shortcut-listen="true"
      >
        <NextIntlClientProvider locale={lang}>
          <NextTopLoader
            color="#00645B"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={true}
            easing="ease"
            speed={200}
            shadow="0 0 10px #2299DD,0 0 5px #2299DD"
            template='<div class="bar" role="bar"><div class="peg"></div></div> 
                <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
            zIndex={1600}
            showAtBottom={false}
          />
          <ReactQueryProvider>
            <StoreProvider>
              <Header />
              {children}
              <Footer />
            </StoreProvider>
          </ReactQueryProvider>
        </NextIntlClientProvider>
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
