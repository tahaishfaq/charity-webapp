import { Bricolage_Grotesque, Onest } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Faun - Children Charity | Empowering Lives",
  description: "Faun is a non-profit organization dedicated to providing essential care, education, and support to children in need across 85+ countries.",
  keywords: ["charity", "children", "donation", "non-profit", "education", "medical care", "volunteer"],
  openGraph: {
    title: "Faun - Children Charity",
    description: "Help us make the world a better place for children.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${onest.variable} antialiased font-sans`}
      >
        <TopBar />
        {children}
      </body>
    </html>
  );
}
