import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import { Menu, Moon, Printer, Sun, X } from "lucide-react";

import { landingContent } from "@/content/landing.pl";
import { siteConfig } from "@/config/site";
import { useClientReady } from "@/context/client-ready";
import "./site-header.css";

const menuId = "mobile-navigation";
const mobileMenuControl = "mobile-menu-control header-control inline-flex";

function ThemeToggle() {
  // The shared theme script also keeps the standalone print editor in sync.
  const dark = document.documentElement.dataset.theme === "dark";
  return (
    <button
      type="button"
      className="header-control theme-toggle inline-flex"
      data-theme-toggle
      aria-label="Tryb ciemny"
      aria-pressed={dark}
      title={dark ? "Włącz tryb jasny" : "Włącz tryb ciemny"}
    >
      <Moon aria-hidden="true" className="theme-moon" />
      <Sun aria-hidden="true" className="theme-sun" />
    </button>
  );
}

function MobileLinks({ available, onClick }: { available: boolean; onClick?: MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <div className="site-container flex flex-col gap-1 py-4">
      {landingContent.navigation.items.map((item) => (
        <a
          key={item.target}
          className="rounded-xl px-4 py-3 font-bold text-[var(--color-olive)] transition-colors hover:bg-[var(--color-brand-soft)]"
          href={siteConfig.links[item.target]}
          tabIndex={available ? undefined : -1}
          onClick={onClick}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const clientReady = useClientReady();

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        menuButtonRef.current?.focus({ preventScroll: true });
        setOpen(false);
      }
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || headerRef.current?.contains(event.target)) return;
      if (menuRef.current?.contains(document.activeElement)) {
        menuButtonRef.current?.focus({ preventScroll: true });
      }
      setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const followMobileLink: MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Keep native fragment scrolling/history and move keyboard focus off the closing menu.
    document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true });
    setOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#tresc-glowna">
        Przejdź do treści
      </a>
      <header
        ref={headerRef}
        className="site-header"
        data-static={!clientReady}
        onBlur={(event) => {
          if (open && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
      >
        <div className="site-container header-row flex min-h-[4.5rem] items-center py-3">
          <a href={siteConfig.links.home} aria-label={`Strona główna serwisu ${siteConfig.name}`} className="mr-auto min-w-0" onClick={open ? followMobileLink : undefined}>
            <img className="brand-logo" src="/branding/odswoich-logo-poziome-color.svg" width="220" height="55" alt={siteConfig.name} />
            <img className="brand-logo brand-logo-dark" src="/branding/odswoich-logo-poziome-on-dark.svg" width="220" height="55" alt={siteConfig.name} />
          </a>

          <nav aria-label={landingContent.navigation.ariaLabel} className="hidden items-center desktop-nav lg:flex">
            {landingContent.navigation.items.map((item) => (
              <a key={item.target} className={item.target === "materials" ? "nav-print" : "nav-link"} href={siteConfig.links[item.target]}>
                {item.target === "materials" && <Printer size={18} aria-hidden="true" />}
                {item.label}
              </a>
            ))}
          </nav>

          <div className="theme-slot">{clientReady && <ThemeToggle />}</div>
          {clientReady ? (
            <button
              ref={menuButtonRef}
              type="button"
              className={`${mobileMenuControl} lg:hidden`}
              aria-label={open ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          ) : (
            <details className="mobile-menu-fallback lg:hidden">
              <summary className={mobileMenuControl}>
                <Menu aria-hidden="true" className="size-5" />
                <span className="sr-only">Menu</span>
              </summary>
              <nav className="mobile-navigation" aria-label="Nawigacja mobilna">
                <MobileLinks available />
              </nav>
            </details>
          )}
        </div>

        {clientReady && (
          <nav
            ref={menuRef}
            id={menuId}
            aria-label="Nawigacja mobilna"
            aria-hidden={!open}
            data-open={open}
            className="mobile-navigation mobile-navigation--enhanced lg:hidden"
          >
            <MobileLinks available={open} onClick={followMobileLink} />
          </nav>
        )}
      </header>
    </>
  );
}
