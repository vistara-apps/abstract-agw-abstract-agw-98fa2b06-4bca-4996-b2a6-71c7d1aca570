import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MemeQuest - Daily Crypto Meme Quests",
  description: "Complete daily meme quests and earn unique NFT rewards on Abstract L2",
  keywords: ["crypto", "memes", "NFT", "quests", "Abstract", "blockchain"],
  openGraph: {
    title: "MemeQuest - Daily Crypto Meme Quests",
    description: "Complete daily meme quests and earn unique NFT rewards",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
