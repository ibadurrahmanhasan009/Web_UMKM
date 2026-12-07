import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_INFO } from "../data/warungData";

const NAV_LINKS = [
  { id: "beranda", href: "#beranda", label: "Beranda" },
  { id: "keunggulan", href: "#keunggulan", label: "Keunggulan" },
  { id: "menu", href: "#menu", label: "Menu" },
  { id: "lokasi", href: "#lokasi", label: "Lokasi & FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("beranda");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      let current = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-40 pointer-events-none">
      <div className="pointer-events-auto max-w-[1360px] w-[94%] mx-auto bg-white/95 backdrop-blur-md rounded-[20px] shadow-lg shadow-[#082E1C]/10 border border-[#D1E4D7] px-3.5 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Logo + Brand Name */}
        <a
          href="#beranda"
          onClick={() => handleNavClick("beranda")}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30] rounded-xl"
        >
          <BrandLogo
            variant="light"
            size="md"
            logoSrc="/imagess/logo-mba-mery.png"
          />
        </a>

        {/* Center: Nav Links with Active Green Pill Indicator (Desktop) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-1.5 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30] ${
                  isActive
                    ? "bg-[#EDF6F0] text-[#0B4F30] font-semibold ring-1 ring-[#B8D6C2]"
                    : "text-[#2E523F] hover:text-[#082E1C] hover:bg-[#F6FAF7]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Green Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#lokasi"
            onClick={() => handleNavClick("lokasi")}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F30] hover:bg-[#136F45] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Kunjungi Warung</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#D1E4D7] text-[#082E1C] hover:bg-[#F2F8F4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto lg:hidden mt-2 max-w-[1360px] w-[94%] mx-auto bg-white/98 backdrop-blur-md rounded-[20px] border border-[#D1E4D7] shadow-xl shadow-[#082E1C]/15 overflow-hidden"
          >
            <nav
              aria-label="Navigasi Seluler"
              className="p-3.5 flex flex-col gap-1.5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between px-4 min-h-[44px] text-base font-medium rounded-full transition-colors ${
                      isActive
                        ? "bg-[#EDF6F0] text-[#0B4F30] font-semibold"
                        : "text-[#082E1C] hover:bg-[#F6FAF7]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <div className="pt-2.5 mt-1 border-t border-[#E2EFE6]">
                <a
                  href="#lokasi"
                  onClick={() => handleNavClick("lokasi")}
                  className="flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F30] hover:bg-[#136F45] rounded-full transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Datang ke Lokasi</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
