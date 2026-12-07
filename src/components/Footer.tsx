import logoMbaMery from "../assets/logo-mba-mery.png";
import { motion, useReducedMotion } from "motion/react";
import { Clock, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_INFO } from "../data/warungData";
import { buildWhatsAppUrl } from "../utils/menuFilter";
import {
  SCROLL_VIEWPORT,
  cardRevealVariants,
  sectionHeaderVariants,
  staggerGridVariants,
} from "../utils/motionVariants";

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS_INFO.whatsappDigits,
    "Halo Warung Makan Mba Mery, saya ingin bertanya tentang menu hari ini.",
  );

  return (
    <footer className="bg-[#082E1C] text-white overflow-x-clip">
      <div className="max-w-[1360px] w-[92%] md:w-[94%] mx-auto py-12 sm:py-14">
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerGridVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
        >
          {/* Brand Summary */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardRevealVariants}
            className="md:col-span-5"
          >
            <div className="flex items-center gap-3">
              <BrandLogo variant="dark" size="md" logoSrc={logoMbaMery} />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#B8D6C2]">
                  Melayani dengan ramah sejak {BUSINESS_INFO.establishedYear}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#D1E4D7] max-w-sm">
              Masakan rumahan segar dengan andalan sayur-sayuran dan jengkol
              spesial. Tersedia pembayaran Tunai & QRIS langsung di tempat.
            </p>
          </motion.div>

          {/* Address & Hours */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardRevealVariants}
            className="md:col-span-4 space-y-3 text-sm text-[#D1E4D7]"
          >
            <p className="font-display font-bold text-white text-base">
              Lokasi & Jam Buka
            </p>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A9D1B8] shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#A9D1B8] shrink-0 mt-0.5" />
              <span className="tabular-nums">
                {BUSINESS_INFO.operatingHoursNote}
              </span>
            </div>
          </motion.div>

          {/* Contact & Quick Links */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardRevealVariants}
            className="md:col-span-3 space-y-3 text-sm text-[#D1E4D7]"
          >
            <p className="font-display font-bold text-white text-base">
              Kontak Langsung
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#B8D6C2] transition-colors min-h-[36px] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#A9D1B8] shrink-0" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <nav
              aria-label="Navigasi Footer"
              className="pt-1 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#B8D6C2]"
            >
              <a href="#beranda" className="hover:text-white transition-colors">
                Beranda
              </a>
              <a
                href="#keunggulan"
                className="hover:text-white transition-colors"
              >
                Keunggulan
              </a>
              <a href="#menu" className="hover:text-white transition-colors">
                Menu
              </a>
              <a href="#lokasi" className="hover:text-white transition-colors">
                Lokasi & FAQ
              </a>
            </nav>
          </motion.div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : sectionHeaderVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#B8D6C2]"
        >
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Pajang, Laweyan,
            Surakarta.
          </p>
          <p>Pembayaran: Tunai & QRIS</p>
        </motion.div>
      </div>
    </footer>
  );
}
