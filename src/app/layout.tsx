import type { Metadata } from "next";
import "./globals.css";
import { SvgSprite } from "@/components/SvgSprite";

const indexingEnabled = process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true";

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
  </head><body><a href="#conteudo" className="skip-link">Pular para o conteúdo</a><SvgSprite />{children}</body></html>;
}
