import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A K Anish John — Software Developer | Python & Django",
  description:
    "Portfolio of A K Anish John, an MCA Graduate and Python/Django Software Developer at Infopark Kochi specializing in scalable backend architectures, MySQL optimization, and web applications.",
  openGraph: {
    title: "A K Anish John — Software Developer",
    description:
      "Python, Django, MySQL, and full-stack web applications portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#0a0a0a] font-sans text-white selection:bg-[#00d2ff]/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
