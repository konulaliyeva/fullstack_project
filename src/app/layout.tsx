import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "One Solution",
    template: "%s | One Solution",
  },
  description: "One Solution ",
  keywords: "company",
  robots: {
    follow: true,
    index: true,
  },
  twitter: {
    card: "summary_large_image",
    site: "@OneSolution",
    title: {
      default: "One Solution",
      template: "%s One Solution",
    },
    description: "One Solution",
  },
  publisher: "One Solution Inc.",
  authors: {
    name: "Konul Aliyeva",
    url: "https://OneSolution.com/",
  },
  applicationName: "One Solution",
  openGraph: {
    url: "https://OneSolution.com/",
    title: "One Solution",
    description: "One Solution",
    siteName: "One Solution",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
