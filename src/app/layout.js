import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./homepage/navbar";
import Footer from "./homepage/footer";
import { ActiveSectionProvider } from "@/components/contexts/ActiveSectionContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Beyond Hack 2025",
  description: "Code Beyond Limits",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ActiveSectionProvider>
          <Navbar />
          {children}
        </ActiveSectionProvider>
      </body>
    </html>
  );
}
