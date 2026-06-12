import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "팝메이커 POPMaker",
  description: "디자인 몰라도 괜찮아요. 골라서 바꾸면 돼요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-canvas text-foreground">
        {children}
      </body>
    </html>
  );
}
