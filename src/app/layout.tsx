import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import './global.css'

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "400", "500", "600", "700"],
  style: ["normal", "italic"], 
});

export const metadata: Metadata = {
  title: "Для Софийки)",
  description: "Когда тебе будет сложно",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* main-container */}
      <body className={`${roboto.variable} main-container`}> 
        {children}
      </body>
    </html>
  );
}
