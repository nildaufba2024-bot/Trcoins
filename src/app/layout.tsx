import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SvgSprite } from "@/components/SvgSprite";
import { BottomNav } from "@/components/BottomNav";
import { PwaRegister } from "@/components/PwaRegister";

const indexingEnabled = process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true";
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#080808" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "TR COINS · GTR Design Supremo", template: "%s · TR COINS" },
  description: "Coins, serviços e DMEs para EA FC 27. Consulte condições e valores vigentes antes do pedido.",
  icons: { icon: "/assets/brand/favicon-64.png", apple: "/assets/brand/app-icon-192.png" },
  manifest: "/manifest.webmanifest",
  robots: indexingEnabled ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><head>
    <link rel="stylesheet" href="/gtr.css" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  </head><body><a href="#conteudo" className="skip-link">Pular para o conteúdo</a><SvgSprite />{children}<BottomNav /><PwaRegister /></body></html>;
}
