import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CupSoda, MapPin, UtensilsCrossed } from 'lucide-react';
import {
  MENU_ITEMS,
  SHOWCASE_DISHES,
  type MenuFilterTab,
  type MenuItem,
} from '../data/warungData';
import { filterMenuItems, formatRupiah, getMenuCounts } from '../utils/menuFilter';
import {
  SCROLL_VIEWPORT,
  cardRevealVariants,
  panelRevealVariants,
  sectionHeaderVariants,
  staggerGridVariants,
} from '../utils/motionVariants';

function ShowcaseCard({
  dish,
  reducedMotion,
}: {
  dish: (typeof SHOWCASE_DISHES)[number];
  reducedMotion: boolean | null;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      variants={reducedMotion ? undefined : cardRevealVariants}
      className="group bg-white border border-[#D1E4D7] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="aspect-[4/3] w-full bg-[#EDF6F0] overflow-hidden">
        {!failed ? (
          <img
            src={dish.image}
            alt={dish.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#0B4F30]">
            <UtensilsCrossed className="w-8 h-8 mb-2" />
            <span className="font-display font-bold text-sm">{dish.title}</span>
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-[#136F45]">{dish.subtitle}</p>
          <h3 className="mt-1 font-display text-base font-bold text-[#082E1C]">
            {dish.title}
          </h3>
        </div>
        <p className="mt-3 pt-2.5 border-t border-[#E2EFE6] font-display text-sm font-bold text-[#0B4F30] tabular-nums">
          {dish.priceLabel}
        </p>
      </div>
    </motion.div>
  );
}

function MenuCard({
  item,
  index,
  reducedMotion,
}: {
  item: MenuItem;
  index: number;
  reducedMotion: boolean | null;
}) {
  const isFood = item.category === 'food';

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={SCROLL_VIEWPORT}
      transition={{
        duration: 0.45,
        delay: reducedMotion ? 0 : (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="bg-white border border-[#D1E4D7] hover:border-[#0B4F30] rounded-xl p-5 flex flex-col justify-between transition-colors duration-150 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                item.isBestSeller
                  ? 'bg-[#0B4F30] text-white'
                  : 'bg-[#EDF6F0] text-[#0B4F30]'
              }`}
              aria-hidden="true"
            >
              {isFood ? (
                <UtensilsCrossed className="w-4 h-4" />
              ) : (
                <CupSoda className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#136F45] truncate">
                {isFood ? 'Makanan' : 'Minuman'}
                {item.highlightTag ? ` · ${item.highlightTag}` : ''}
              </p>
              <h3 className="font-display text-lg font-bold text-[#082E1C] leading-snug">
                {item.name}
              </h3>
            </div>
          </div>

          <span className="font-display text-base sm:text-lg font-bold text-[#0B4F30] tabular-nums whitespace-nowrap shrink-0">
            {formatRupiah(item.price)}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#355644]">
          {item.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EDF6F0] flex items-center justify-between text-xs text-[#3B5949]">
        <span>Pesan langsung di warung</span>
        {item.isBestSeller && (
          <span className="font-semibold text-[#0B4F30]">Paling Laris</span>
        )}
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const [activeTab, setActiveTab] = useState<MenuFilterTab>('all');
  const prefersReducedMotion = useReducedMotion();
  const counts = getMenuCounts(MENU_ITEMS);
  const filteredItems = filterMenuItems(MENU_ITEMS, activeTab);

  const tabs: { id: MenuFilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'Semua Menu', count: counts.all },
    { id: 'food', label: 'Makanan', count: counts.food },
    { id: 'drink', label: 'Minuman', count: counts.drink },
    { id: 'bestseller', label: 'Best Seller', count: counts.bestseller },
  ];

  return (
    <section
      id="menu"
      className="bg-[#F6FAF7] py-14 sm:py-20 border-b border-[#E2EFE6] overflow-x-clip"
    >
      <div className="max-w-[1360px] w-[92%] md:w-[94%] mx-auto">
        {/* Section Heading */}
        <motion.div
          variants={prefersReducedMotion ? undefined : sectionHeaderVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#136F45]">
              Best Seller & Daftar Menu Lengkap
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#082E1C]">
              Sayur-sayuran Segar & Hidangan Rp 5.000
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#355644] leading-relaxed">
              Menu paling laris adalah aneka sayur-sayuran segar dan olahan jengkol spesial. Semua porsi nasi seharga Rp 5.000 dan minuman segar mulai Rp 3.000.
            </p>
          </div>
        </motion.div>

        {/* Signature Photo Showcase Strip */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerGridVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {SHOWCASE_DISHES.map((dish) => (
            <ShowcaseCard
              key={dish.id}
              dish={dish}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>

        {/* Interactive Filter Bar */}
        <motion.div
          variants={prefersReducedMotion ? undefined : sectionHeaderVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D1E4D7]"
        >
          <div
            role="tablist"
            aria-label="Filter kategori menu"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#D1E4D7] rounded-xl w-full sm:w-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30] ${
                    isActive
                      ? 'bg-[#0B4F30] text-white'
                      : 'text-[#2E523F] hover:bg-[#EDF6F0] hover:text-[#082E1C]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="tabular-nums opacity-80">({tab.count})</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#355644] tabular-nums">
            Menampilkan {filteredItems.length} menu pilihan
          </p>
        </motion.div>

        {/* Filtered Menu Grid */}
        <div
          data-testid="menu-grid"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {filteredItems.map((item, idx) => (
            <MenuCard
              key={item.id}
              item={item}
              index={idx}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Direct Dine-in Order Banner */}
        <motion.div
          variants={prefersReducedMotion ? undefined : panelRevealVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="mt-8 bg-white border border-[#D1E4D7] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="min-w-0">
            <p className="font-display text-base sm:text-lg font-bold text-[#082E1C]">
              Ingin Menikmati Langsung Selagi Hangat?
            </p>
            <p className="mt-1 text-sm text-[#355644]">
              Semua pemesanan dilayani langsung di warung (makan di tempat atau bungkus) mulai pukul 05.00 WIB.
            </p>
          </div>
          <a
            href="#lokasi"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F30] hover:bg-[#136F45] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F30]"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Cek Lokasi Warung</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
