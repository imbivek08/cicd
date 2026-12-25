import { Instrument_Serif, Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Bivek Yadav — DevOps Engineer & Full-Stack Developer",
  description:
    "Bivek Yadav is a DevOps engineer focused on cloud infrastructure, automation, reliable delivery, and full-stack application development.",
  icons: {
    icon: "/fevicon.jpeg",
  },
  openGraph: {
    title: "Bivek Yadav — DevOps Engineer & Full-Stack Developer",
    description:
      "Cloud infrastructure, automation, reliable delivery, and full-stack application development.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top" className={`${sans.variable} ${display.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
