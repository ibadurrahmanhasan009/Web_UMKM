import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Leaf } from "lucide-react";
import { BUSINESS_INFO, HERITAGE_HIGHLIGHTS } from "../data/warungData";
import {
  SCROLL_VIEWPORT,
  cardRevealVariants,
  panelRevealVariants,
  sectionHeaderVariants,
  staggerGridVariants,
} from "../utils/motionVariants";

export function HeritageSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="keunggulan"
      className="bg-white py-14 sm:py-20 border-b border-[#E2EFE6] overflow-x-clip"
    >
      <div className="max-w-[1360px] w-[92%] md:w-[94%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Image Column */}
          <motion.div
            variants={prefersReducedMotion ? undefined : panelRevealVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-[#D1E4D7] bg-[#F6FAF7]">
              {!imgFailed ? (
                <img
                  src="src/assets/foto_warung_mbak_mery_asli_diputar.png"
                  alt="Sayuran hijau segar, bumbu dapur, dan jengkol pilihan yang disiapkan setiap pagi di Warung Makan Mba Mery"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-8 text-center bg-[#EDF6F0] text-[#0B4F30]">
                  <Leaf className="w-10 h-10 mb-3" />
                  <p className="font-display font-bold text-lg">
                    Bahan Segar Setiap Pagi
                  </p>
                </div>
              )}

              <div className="p-4 sm:p-5 bg-[#0B4F30] text-white">
                <p className="text-xs font-medium text-[#CBE3D4]">
                  Tradisi Dapur Rumahan · Berdiri{" "}
                  {BUSINESS_INFO.establishedYear}
                </p>
                <p className="mt-1 font-display text-lg font-bold leading-snug">
                  Lebih dari 10 tahun menyajikan sarapan hangat & bersih di
                  Pajang, Surakarta
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + 4 Highlights */}
          <div className="lg:col-span-7">
            <motion.div
              variants={
                prefersReducedMotion ? undefined : sectionHeaderVariants
              }
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
            >
              <p className="text-xs sm:text-sm font-semibold text-[#136F45]">
                Kenapa Memilih Kami · Sejak {BUSINESS_INFO.establishedYear}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#082E1C]">
                Bahan Segar Tiap Pagi, Bersih, dan Menu Jengkol Istimewa
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#355644] max-w-2xl">
                Sejak tahun 2016, Warung Makan Mba Mery menjaga kualitas masakan
                rumahan dengan bahan yang baru dibeli setiap subuh, tempat makan
                yang selalu bersih, serta menu unik seperti jengkol yang jarang
                dijumpai di warung lain.
              </p>
            </motion.div>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerGridVariants}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {HERITAGE_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  variants={
                    prefersReducedMotion ? undefined : cardRevealVariants
                  }
                  className="bg-[#F6FAF7] border border-[#D1E4D7] rounded-xl p-4 sm:p-5"
                >
                  <p className="text-xs font-semibold text-[#136F45] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-[#082E1C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#355644]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
