import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Banknote,
  Check,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  Phone,
  QrCode,
  Quote,
} from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS } from '../data/warungData';
import { buildGoogleMapsSearchUrl, buildWhatsAppUrl } from '../utils/menuFilter';
import {
  SCROLL_VIEWPORT,
  cardRevealVariants,
  panelRevealVariants,
  staggerGridVariants,
} from '../utils/motionVariants';

export function VisitAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mapsUrl = buildGoogleMapsSearchUrl(BUSINESS_INFO.address);
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS_INFO.whatsappDigits,
    'Halo Warung Makan Mba Mery, saya ingin bertanya tentang lokasi atau menu hari ini.',
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      // Fallback safely if clipboard permissions are restricted
      setCopiedAddress(false);
    }
  };

  return (
    <section id="lokasi" className="bg-white py-14 sm:py-20 overflow-x-clip">
      <div className="max-w-[1360px] w-[92%] md:w-[94%] mx-auto">
        {/* Testimonial + Payment/Visit Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Visit Information & Payment Methods */}
          <motion.div
            variants={prefersReducedMotion ? undefined : panelRevealVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="lg:col-span-7 bg-[#F6FAF7] border border-[#D1E4D7] rounded-2xl p-6 sm:p-8"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#136F45]">
              Kunjungi Langsung · Pajang, Laweyan, Surakarta
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#082E1C]">
              Lokasi, Jam Buka & Pembayaran
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#355644] leading-relaxed">
              Datang langsung ke warung kami untuk memilih aneka sayur-sayuran dan lauk hangat langsung dari meja saji.
            </p>

            {/* Key Info Rows */}
            <motion.div
              variants={prefersReducedMotion ? undefined : staggerGridVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="mt-6 space-y-4"
            >
              <motion.div
                variants={prefersReducedMotion ? undefined : cardRevealVariants}
                className="bg-white border border-[#D1E4D7] rounded-xl p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <MapPin className="w-5 h-5 text-[#0B4F30] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#136F45]">Alamat Warung</p>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#082E1C]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Salin alamat warung"
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#0B4F30] bg-[#F6FAF7] border border-[#D1E4D7] hover:bg-[#EDF6F0] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </motion.div>

              <motion.div
                variants={prefersReducedMotion ? undefined : cardRevealVariants}
                className="bg-white border border-[#D1E4D7] rounded-xl p-4 flex items-start gap-3.5"
              >
                <Clock className="w-5 h-5 text-[#0B4F30] shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#136F45]">Jam Operasional</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#082E1C] tabular-nums">
                    {BUSINESS_INFO.operatingHoursNote}
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={prefersReducedMotion ? undefined : cardRevealVariants}
                className="bg-white border border-[#D1E4D7] rounded-xl p-4"
              >
                <p className="text-xs font-semibold text-[#136F45]">
                  Metode Pembayaran Diterima
                </p>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F6FAF7] border border-[#E2EFE6]">
                    <Banknote className="w-5 h-5 text-[#0B4F30] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-[#082E1C]">Tunai (Cash)</p>
                      <p className="text-xs text-[#355644]">Bayar langsung di kasir</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F6FAF7] border border-[#E2EFE6]">
                    <QrCode className="w-5 h-5 text-[#0B4F30] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-[#082E1C]">QRIS</p>
                      <p className="text-xs text-[#355644]">Scan praktis semua e-wallet & bank</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F30] hover:bg-[#136F45] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Buka Petunjuk Arah</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0B4F30] bg-white border border-[#B8D6C2] hover:bg-[#EDF6F0] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Testimonial + FAQ Accordion */}
          <motion.div
            variants={prefersReducedMotion ? undefined : staggerGridVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Testimonial Card */}
            <motion.div
              variants={prefersReducedMotion ? undefined : cardRevealVariants}
              className="bg-[#0B4F30] text-white rounded-2xl p-6 sm:p-7"
            >
              <Quote className="w-7 h-7 text-[#A9D1B8]" aria-hidden="true" />
              <blockquote className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug">
                &ldquo;{BUSINESS_INFO.testimonialQuote}&rdquo;
              </blockquote>
              <div className="mt-4 pt-4 border-t border-white/15">
                <p className="text-sm font-semibold text-white">
                  {BUSINESS_INFO.testimonialAuthor}
                </p>
                <p className="text-xs text-[#CBE3D4] mt-0.5">
                  {BUSINESS_INFO.testimonialContext} · Sejak {BUSINESS_INFO.establishedYear}
                </p>
              </div>
            </motion.div>

            {/* Interactive FAQ Accordion */}
            <motion.div
              variants={prefersReducedMotion ? undefined : cardRevealVariants}
              className="bg-white border border-[#D1E4D7] rounded-2xl p-5 sm:p-6"
            >
              <h3 className="font-display text-xl font-bold text-[#082E1C]">
                Pertanyaan Umum (FAQ)
              </h3>
              <p className="mt-1 text-sm text-[#355644]">
                Informasi cepat sebelum Anda berkunjung ke warung.
              </p>

              <div className="mt-4 divide-y divide-[#E2EFE6]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-3 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left py-1.5 text-sm sm:text-base font-semibold text-[#082E1C] hover:text-[#0B4F30] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30] rounded-lg"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#0B4F30] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-panel-${faq.id}`}
                          className="pt-1.5 pb-2 text-sm leading-relaxed text-[#355644]"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
