import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A K Anish John — Software Developer & AI Enthusiast",
  description:
    "Portfolio of A K Anish John, an MCA Graduate, Software Developer & AI Enthusiast at Infopark Kochi specializing in Python, Django, MySQL architectures, and machine learning systems.",
  openGraph: {
    title: "A K Anish John — Software Developer & AI Enthusiast",
    description:
      "Python, Django, MySQL, and AI/ML web applications portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#090d16] font-sans text-slate-50 selection:bg-emerald-500/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
