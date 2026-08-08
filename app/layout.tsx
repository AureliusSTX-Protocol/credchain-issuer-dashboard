import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "./nav";
import { DemoWorkspaceProvider } from "@/lib/demo-data";
import { WalletProvider } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "StellarPass | Community access on Stellar",
  description: "A wallet-native membership and access layer for communities on Stellar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <DemoWorkspaceProvider>
            <Nav />
            <main>{children}</main>
          </DemoWorkspaceProvider>
        </WalletProvider>
      </body>
    </html>
  );
}
