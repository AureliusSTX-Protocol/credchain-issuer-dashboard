import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "CredChain Issuer Dashboard",
  description: "Issue verifiable academic micro-credentials on Stellar."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

