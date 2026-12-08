import type { Metadata } from "next";
import StyledComponentsRegistry from "@/lib/registry";
import { StoreProvider } from "@/lib/store";
import ToastHost from "@/components/shared/toast/toastHost";
import "./globals.css";

export const metadata: Metadata = {
  title: "GenSite — Gerador de sites moderno",
  description:
    "GenSite é um gerador de sites moderno, multi-tenant e responsivo. Crie páginas, edite textos e publique sites em minutos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>
          <StoreProvider>
            {children}
            <ToastHost />
          </StoreProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
