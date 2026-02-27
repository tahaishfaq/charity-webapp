import {
  Bricolage_Grotesque,
  Onest,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Preloader } from "@/components/layout/Preloader";
import { LocomotiveScroll } from "@/components/layout/LocomotiveScroll";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { UserStoreHydrator } from "@/components/providers/UserStoreHydrator";
import { Toaster } from "@/components/ui/sonner";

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

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Khidmateinsaniyat - Children Charity | Empowering Lives",
  description:
    "Khidmateinsaniyat is a non-profit organization dedicated to providing essential care, education, and support to children in need across 85+ countries.",
  keywords: [
    "charity",
    "children",
    "donation",
    "non-profit",
    "education",
    "medical care",
    "volunteer",
  ],
  openGraph: {
    title: "Khidmateinsaniyat - Children Charity",
    description: "Help us make the world a better place for children.",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${bricolage.variable} ${onest.variable} ${plusJakartaSans.variable} antialiased font-sans`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <Preloader />
        <TopBar />
        <SessionProvider>
          <UserStoreHydrator>
            <LocomotiveScroll>{children}</LocomotiveScroll>
            <Toaster />
          </UserStoreHydrator>
        </SessionProvider>
      </body>
    </html>
  );
}
