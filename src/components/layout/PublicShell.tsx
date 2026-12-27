"use client";

import { useState, type ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer, type FooterService, type FooterSettings } from "@/components/layout/Footer";
import { FloatingContactButtons } from "@/components/layout/FloatingContactButtons";
import { CookieBanner } from "@/components/layout/CookieBanner";

export interface PublicShellSettings extends FooterSettings {
  whatsappNumber: string;
  telegramHandle: string;
}

interface PublicShellProps {
  settings: PublicShellSettings;
  services: FooterService[];
  children: ReactNode;
}

export function PublicShell({ settings, services, children }: PublicShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        phonePrimary={settings.phonePrimary}
        onMobileMenuChange={setMobileMenuOpen}
      />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer settings={settings} services={services} />
      <FloatingContactButtons
        whatsappNumber={settings.whatsappNumber}
        telegramHandle={settings.telegramHandle}
        hidden={mobileMenuOpen}
      />
      <CookieBanner />
    </div>
  );
}
