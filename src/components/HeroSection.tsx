import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_INFO, CORE_VALUES, HERO_SLIDES } from "../data/warungData";
import {
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSwipeDirection,
} from "../utils/menuFilter";
import {
  SCROLL_VIEWPORT,
  cardRevealVariants,
  staggerGridVariants,
} from "../utils/motionVariants";

const SLIDE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VALUE_ICONS = {
  delicious: UtensilsCrossed,
  friendly: HeartHandshake,
  fast: Clock,
} as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [[activeSlide, direction], setSlideState] = useState<[number, number]>([
    0, 1,
  ]);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeSlide];

  const goNext = useCallback(() => {
    setSlideState(([idx]) => [getNextSlideIndex(idx, totalSlides), 1]);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setSlideState(([idx]) => [getPrevSlideIndex(idx, totalSlides), -1]);
  }, [totalSlides]);

  const goToSlide = (targetIdx: number) => {
    setSlideState(([idx]) => {
      if (targetIdx === idx) return [idx, 1];
      return [targetIdx, targetIdx > idx ? 1 : -1];
    });
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalSlides <= 1) return;
    const interval = window.setInterval(() => {
      setSlideState(([idx]) => [getNextSlideIndex(idx, totalSlides), 1]);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const swipe = resolveSwipeDirection(info.offset.x, info.velocity.x);
    if (swipe === "next") {
      goNext();
    } else if (swipe === "prev") {
      goPrev();
    }
  };

  return (
    <section id="beranda" className="relative bg-white overflow-x-clip">
      {/* Full-Bleed Organic Green Backdrop + Wave */}
      <div className="relative bg-gradient-to-br from-[#F7FBF8] via-white to-[#EDF6F0] pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32 overflow-hidden">
        {/* Right-Side Organic Green Sweep for Desktop/Tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[54%] bg-gradient-to-br from-[#136F45] via-[#0B4F30] to-[#083B23] lg:rounded-bl-[140px] opacity-10 lg:opacity-100"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          fill="none"
          className="pointer-events-none absolute bottom-12 left-[-50px] w-[220px] h-auto text-[#136F45]/10"
        >
          <path
            d="M40 250C65 145 140 70 255 55C235 170 155 245 40 250Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom Green Wave Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 lg:h-28 overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,36 C240,98 520,108 820,62 C1080,22 1280,18 1440,48 L1440,120 L0,120 Z"
              fill="#0B4F30"
            />
          </svg>
        </div>

        {/* Wide Hero Grid Container */}
        <div className="relative z-10 max-w-[1360px] w-[92%] md:w-[94%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Badge, Headline, Subheadline, Quick Info, Dual CTAs */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: SLIDE_EASE }}
              className="lg:col-span-5 flex flex-col justify-center min-w-0"
            >
              <div>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#EDF6F0] border border-[#B8D6C2] text-[#0B4F30] text-xs sm:text-sm font-semibold tracking-wide">
                  Lezat • Bersih • Terjangkau
                </span>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.7rem)] font-bold leading-[1.06] tracking-tight text-[#082E1C]">
                  {BUSINESS_INFO.name}
                </h1>

                <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#355644] max-w-xl">
                  Masakan rumahan hangat sejak {BUSINESS_INFO.establishedYear}{" "}
                  di {BUSINESS_INFO.shortAddress}. Nikmati aneka sayur-sayuran
                  segar, menu nasi mulai Rp 5.000, minuman Rp 3.000, serta
                  olahan jengkol spesial setiap pagi.
                </p>

                {/* Crisp Info Strip */}
                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="bg-white border border-[#D1E4D7] rounded-2xl p-3 shadow-xs min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-[#3B5949] truncate">
                      Menu Nasi
                    </p>
                    <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#0B4F30] tabular-nums whitespace-nowrap">
                      Rp 5.000
                    </p>
                  </div>

                  <div className="bg-white border border-[#D1E4D7] rounded-2xl p-3 shadow-xs min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-[#3B5949] truncate">
                      Minuman Mulai
                    </p>
                    <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#0B4F30] tabular-nums whitespace-nowrap">
                      Rp 3.000
                    </p>
                  </div>

                  <div className="bg-white border border-[#D1E4D7] rounded-2xl p-3 shadow-xs min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-[#3B5949] truncate">
                      Buka (WIB)
                    </p>
                    <p className="mt-0.5 font-display text-xs sm:text-[15px] font-bold text-[#082E1C] tabular-nums whitespace-nowrap">
                      05.00–13.00
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#lokasi"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0B4F30] hover:bg-[#136F45] rounded-full shadow-md shadow-[#0B4F30]/20 transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                >
                  <span>Datang ke Warung</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B4F30] bg-white border-2 border-[#0B4F30] hover:bg-[#EDF6F0] rounded-full transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                >
                  <span>Lihat Menu</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Large Full-Space Interactive Image Slider */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: SLIDE_EASE }}
              className="lg:col-span-7 relative pt-3"
            >
              {/* Handwritten Accent Badge */}
              <div className="pointer-events-none absolute -top-1 left-3 sm:left-6 z-20 -rotate-2 bg-white border-2 border-[#B8D6C2] rounded-2xl px-4 py-1.5 shadow-lg shadow-[#082E1C]/15">
                <span className="font-[family-name:var(--font-hand)] text-xl sm:text-2xl font-bold text-[#0B4F30] leading-none block">
                  Masakan Enak Setiap Hari!
                </span>
              </div>

              <div
                className="relative flex flex-col bg-white/95 p-2 sm:p-2.5 rounded-[28px] sm:rounded-[34px] shadow-2xl shadow-[#082E1C]/25 border border-white/80"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                aria-roledescription="carousel"
                aria-label="Galeri menu andalan Warung Makan Mba Mery"
              >
                <div className="flex flex-col bg-white rounded-[22px] sm:rounded-[26px] border border-[#D1E4D7] overflow-hidden">
                  {/* Swipeable Image Viewport */}
                  <div className="relative min-h-[290px] sm:min-h-[380px] lg:min-h-[430px] bg-[#EDF6F0] overflow-hidden touch-pan-y select-none">
                    <AnimatePresence
                      initial={false}
                      custom={direction}
                      mode="popLayout"
                    >
                      <motion.div
                        key={currentSlide.id}
                        custom={direction}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: direction > 0 ? 56 : -56 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: direction > 0 ? -56 : 56 }
                        }
                        transition={{ duration: 0.42, ease: SLIDE_EASE }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        onDragEnd={handleDragEnd}
                        className="absolute inset-0 cursor-grab active:cursor-grabbing"
                      >
                        {!failedImages[currentSlide.id] ? (
                          <img
                            src={currentSlide.image}
                            alt={currentSlide.alt}
                            referrerPolicy="no-referrer"
                            draggable={false}
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [currentSlide.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EDF6F0] to-[#D1E4D7] text-[#0B4F30]">
                            <Utensils className="w-12 h-12 mb-3" />
                            <p className="font-display text-lg font-bold">
                              {currentSlide.title}
                            </p>
                            <p className="text-sm text-[#355644] mt-1">
                              {currentSlide.kicker}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Top-Right Slide Index Counter */}
                    <div className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#082E1C]/80 text-white text-xs font-semibold tabular-nums backdrop-blur-xs">
                      {activeSlide + 1} / {totalSlides}
                    </div>

                    {/* Prev / Next Navigation Buttons */}
                    <div className="pointer-events-none absolute inset-x-3 sm:inset-x-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Slide sebelumnya"
                        className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#0B4F30] border border-[#D1E4D7] shadow-md transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Slide berikutnya"
                        className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#0B4F30] border border-[#D1E4D7] shadow-md transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Caption & Pagination Dots */}
                  <div className="shrink-0 bg-white border-t border-[#D1E4D7] px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -6 }
                        }
                        transition={{ duration: 0.22, ease: SLIDE_EASE }}
                        className="min-w-0"
                      >
                        <p className="text-xs font-semibold text-[#136F45] truncate">
                          {currentSlide.kicker}
                        </p>
                        <div className="mt-0.5 flex items-baseline gap-2.5 flex-wrap">
                          <p
                            data-testid="hero-slide-title"
                            className="font-display text-base sm:text-lg font-bold text-[#082E1C] truncate"
                          >
                            {currentSlide.title}
                          </p>
                          <span className="font-display text-sm sm:text-base font-bold text-[#0B4F30] tabular-nums whitespace-nowrap">
                            {currentSlide.priceLabel}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div
                      role="tablist"
                      aria-label="Pilih foto menu unggulan"
                      className="flex items-center gap-1.5 shrink-0"
                    >
                      {HERO_SLIDES.map((slide, index) => {
                        const isCurrent = index === activeSlide;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Slide ${index + 1}: ${slide.title}`}
                            onClick={() => goToSlide(index)}
                            className="inline-flex items-center justify-center min-w-[28px] min-h-[36px] px-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
                          >
                            <span
                              className={`block h-2.5 rounded-full transition-all duration-200 ${
                                isCurrent
                                  ? "w-6 bg-[#0B4F30]"
                                  : "w-2.5 bg-[#C5DEC9] hover:bg-[#136F45]"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating 3-Item Core Values Card */}
      <div className="relative z-20 bg-[#0B4F30] pb-10 sm:pb-12">
        <div className="max-w-[1360px] w-[92%] md:w-[94%] mx-auto -mt-12 sm:-mt-16">
          <motion.div
            variants={prefersReducedMotion ? undefined : staggerGridVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="bg-white rounded-[20px] shadow-xl shadow-[#082E1C]/15 border border-[#D1E4D7] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2EFE6]"
          >
            {CORE_VALUES.map((val) => {
              const Icon =
                VALUE_ICONS[val.id as keyof typeof VALUE_ICONS] ??
                UtensilsCrossed;
              return (
                <motion.div
                  key={val.id}
                  variants={
                    prefersReducedMotion ? undefined : cardRevealVariants
                  }
                  className="p-5 sm:p-6 lg:p-7 flex items-center gap-4"
                >
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EDF6F0] border border-[#B8D6C2] text-[#0B4F30] flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#082E1C] leading-snug">
                      {val.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#355644] leading-snug">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Crisp Curved Transition from Emerald Base Back into Clean White Heritage Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 sm:h-8 overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,12 C360,48 1080,48 1440,12 L1440,48 L0,48 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
