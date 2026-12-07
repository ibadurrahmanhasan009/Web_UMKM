import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_INFO } from "../data/warungData";
import logoMbaMery from "../assets/logo-mba-mery.png";

interface PreloaderProps {
  onComplete?: () => void;
}

const PROGRESS_DURATION_MS = 2200;
const HOLD_DURATION_MS = 400;
const TOTAL_DURATION_MS = PROGRESS_DURATION_MS + HOLD_DURATION_MS;

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const params = new URLSearchParams(window.location.search);
    return params.get("autostart") !== "1";
  });
  const [progress, setProgress] = useState<number>(() =>
    prefersReducedMotion ? 100 : 0,
  );

  const finishPreloader = useCallback(() => {
    document.body.style.overflow = "";
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    if (prefersReducedMotion) {
      setProgress(100);
      const reducedTimer = window.setTimeout(() => {
        finishPreloader();
      }, 400);
      return () => {
        window.clearTimeout(reducedTimer);
        document.body.style.overflow = "";
      };
    }

    let rafId = 0;
    const startTime = performance.now();

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / PROGRESS_DURATION_MS, 1);
      // Smooth ease-out cubic curve matching visual bar progression
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    rafId = window.requestAnimationFrame(updateProgress);

    const exitTimer = window.setTimeout(() => {
      finishPreloader();
    }, TOTAL_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, [visible, prefersReducedMotion, finishPreloader]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
      }}
    >
      {visible && (
        <motion.div
          key="warung-preloader"
          data-testid="preloader"
          role="status"
          aria-live="polite"
          aria-label="Memuat Warung Makan Mba Mery"
          initial={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  y: "-100%",
                  opacity: 0.98,
                  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B4F30] text-white px-6 select-none"
        >
          {/* Subtle decorative botanical backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.09)_0%,rgba(11,79,48,0)_62%)]"
          />

          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
          >
            <div className="p-2 rounded-2xl bg-white/10 border border-white/20 shadow-lg">
              <BrandLogo variant="dark" size="lg" logoSrc={logoMbaMery} />
            </div>
            <p className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#D1E4D7]">
              Menyiapkan sajian hangat sejak {BUSINESS_INFO.establishedYear}...
            </p>

            {/* Smooth Progress Bar + Percentage */}
            <div className="mt-7 w-full max-w-[260px]">
              <div
                aria-hidden="true"
                className="w-full h-2 rounded-full bg-white/20 overflow-hidden p-0.5"
              >
                <div
                  style={{
                    transform: `scaleX(${progress / 100})`,
                    transformOrigin: "left center",
                  }}
                  className="h-full w-full bg-white rounded-full"
                />
              </div>
              <p
                data-testid="preloader-percent"
                className="mt-2 text-xs font-semibold text-[#D1E4D7] tabular-nums tracking-wide"
              >
                {progress}%
              </p>
            </div>

            {/* Subtle Skip Button */}
            <button
              type="button"
              onClick={finishPreloader}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 active:bg-white/25 border border-white/25 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Lewati
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
