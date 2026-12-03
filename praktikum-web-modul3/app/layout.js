
import { Geist } from "next/font/google";
import { Suspense } from "react";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import ConditionalMain from "@/components/ConditionalMain";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "APEX MOTORS",
  description: "Website APEX MOTORS js 16.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}>
          <ConditionalNavbar />
          <ConditionalMain>
            {children}
          </ConditionalMain>
        </Suspense>
      </body>
    </html>
  );
}
