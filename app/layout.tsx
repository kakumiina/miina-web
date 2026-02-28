import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ミーナ | miina — AI Secretary & Life Partner",
  description: "AI秘書ミーナ。知恵と戦略の女神ミネルヴァから生まれた、新しい関係性の形。",
  openGraph: {
    title: "ミーナ | miina — AI Secretary & Life Partner",
    description: "AI秘書ミーナ。知恵と戦略の女神ミネルヴァから生まれた、新しい関係性の形。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
