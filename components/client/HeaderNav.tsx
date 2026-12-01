"use client";
// components/client/HeaderNav.tsx

import React, { useEffect, useState } from "react";
import { OCEANIA_MARKETS, isOceaniaMarket } from "../../lib/oceania-offer";
import { useLang } from "./LanguageProvider";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { dict } from "../shared/dict";
import { MzansiLogo } from "../shared/MzansiLogo";
import { generateWhatsAppLink } from "../shared/utils";
import { useWaPrefillOverride } from "./WaPrefillContext";

export function HeaderNav() {
  const { lang } = useLang();
  const t = dict[lang];
  const waOverride = useWaPrefillOverride();
  const [menuOpen, setMenuOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<Event | null>(null);
  const [ua, setUA] = useState("");

  useEffect(() => {
    setUA(navigator.userAgent);
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = () => {
    if (!installPrompt) return;
    (installPrompt as unknown as { prompt: () => void }).prompt();
    (installPrompt as unknown as { userChoice: Promise<{ outcome: string }> })
      .userChoice.then((c) => { if (c.outcome === "accepted") setInstallPrompt(null); });
  };

  const home = `/${lang}`;
  const navLinks = isOceaniaMarket(lang) ? [
    { href: `${home}#plans`, label: t.nav.offers },
    { href: `${home}/free-trial`, label: "Free trial" },
    { href: `${home}/sa-abroad/${OCEANIA_MARKETS[lang].slug}`, label: "Viewing guide" },
  ] : [
    { href: `${home}#offers`, label: t.nav.offers },
    { href: `${home}#channels`,      label: t.nav.channels },
    { href: `${home}#countries`,     label: t.nav.countries },
    { href: `${home}#international`, label: t.nav.international },
    { href: `${home}#devices`,       label: t.nav.devices },
    { href: `${home}#cities`,        label: t.nav.cities },
    { href: `${home}#faq`,           label: t.nav.faq },
    { href: `${home}#setup`,         label: t.nav.setup },
  ];

  return (
    <>
      <header className="header">
        <nav className="nav">
          <a href={home} className="brand" aria-label="Mzansi Stream">
            <MzansiLogo size={34} showText={true} />
          </a>
          <div className="links">
            {navLinks.map(l => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
            <LocaleSwitcher variant="desktop" />
            {installPrompt && (
              <button onClick={handleInstallClick} className="installBtn" type="button">
                📲 {t.nav.install}
              </button>
            )}
          </div>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
            type="button"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="mobileMenu" onClick={() => setMenuOpen(false)}>
          <div className="mobileMenuLogo">
            <MzansiLogo size={40} showText={true} />
          </div>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <LocaleSwitcher
            variant="mobile"
            onSelect={() => setMenuOpen(false)}
          />
          <a
            className="btnPrimary"
            href={waOverride?.href ?? generateWhatsAppLink(t.whatsapp.generic, ua, "Mobile-Menu")}
            target="_blank"
            rel="noreferrer"
            style={{ textAlign: "center", marginTop: 8 }}
          >
            💬 WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
