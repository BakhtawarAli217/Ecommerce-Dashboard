import { Geist, Geist_Mono , Inter } from "next/font/google";
import "./globals.css";
import SideBar from "@/components/SideBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const InterFont=Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata = {
  title: "Dashboard",
  description: "E commerce Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${InterFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F9FF]">
        <SideBar/>
        <main>{children}</main>
        </body>
    </html>
  );
}
