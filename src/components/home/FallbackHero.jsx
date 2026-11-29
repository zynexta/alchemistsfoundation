import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Flower2, Heart, Leaf } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

const HERO_CARDS = [
  {
    title: 'Siddha Learning',
    subtitle: 'Traditional healing & life sciences',
    to: '/siddha-catalogue',
    icon: Leaf,
    image: '/siddha-card-bg.webp',
  },
  {
    title: 'Yoga Classes',
    subtitle: 'Wellness for body, mind and life',
    to: '/yoga-classes',
    icon: Flower2,
    image: '/yoga-card-bg.webp',
  },
  {
    title: 'Courses & Workshops',
    subtitle: 'Short & long-term learning programs',
    to: '/courses',
    icon: BookOpen,
    image: '/courses-card-bg.webp',
  },
];

export function FallbackHero() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();

  return (
    <section className="relative overflow-hidden border-b border-forest/15 bg-forest-dark text-white lg:flex lg:min-h-[600px] lg:items-center">
      {/* Clean Hero Background Image with directional readability gradient */}
      <img
        src="/hero-banner.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E261E]/72 via-[#102C23]/60 to-[#102C23]/55 lg:bg-gradient-to-r lg:from-[#0E261E]/96 lg:via-[#14362B]/82 lg:to-[#102C23]/35"
        aria-hidden="true"
      />

      <div className="container-editorial relative pt-12 pb-10 sm:py-20 lg:py-28">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-white/90 sm:text-sm">
              <Leaf className="h-4 w-4 shrink-0 text-gold" />
              <span>Academy of Alchemists Foundation</span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.75rem]">
              {t.hero.headlineTop}
              <span className="mt-1 block italic text-gold">{t.hero.headlineGold}</span>
            </h1>

            <p className="max-w-xl text-sm font-normal leading-relaxed text-white/95 drop-shadow-sm sm:text-base">
              {t.hero.centreTagline}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => openDonationModal()}
                className="btn-gold justify-center whitespace-nowrap px-3 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-base"
              >
                <Heart className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                {t.hero.primaryCta}
              </button>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-white/35 bg-forest-dark/40 px-3 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:gap-2 sm:px-5 sm:py-3 sm:text-base"
              >
                {t.hero.explorePrograms}
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive Cards */}
          <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-4 lg:col-span-6">
            {HERO_CARDS.map(({ title, subtitle, to, icon: Icon, image }, idx) => {
              const cardText =
                idx === 0
                  ? { t: t.hero.cards.siddhaTitle, s: t.hero.cards.siddhaSub }
                  : idx === 1
                    ? { t: t.hero.cards.yogaTitle, s: t.hero.cards.yogaSub }
                    : { t: t.hero.cards.coursesTitle, s: t.hero.cards.coursesSub };
              return (
              <Link
                key={title}
                to={to}
                className="group relative flex min-h-[88px] flex-col justify-end overflow-hidden rounded-xl border border-white/40 bg-[#12372B] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 sm:min-h-[268px] sm:rounded-2xl sm:border-white/45"
              >
                {/* Upper photographic artwork (edge-to-edge top 58% on sm+, full card on mobile) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden sm:inset-x-0 sm:bottom-auto sm:top-0 sm:h-[58%]">
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Smooth bottom-to-top forest-green gradient overlay (desktop/tablet) */}
                <div
                  className="pointer-events-none absolute inset-0 hidden sm:block"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(18,55,43,1) 0%, rgba(18,55,43,1) 42%, rgba(18,55,43,0.82) 53%, rgba(18,55,43,0.32) 66%, rgba(18,55,43,0.04) 80%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />
                {/* Mobile horizontal overlay for compact card readability */}
                <div
                  className="pointer-events-none absolute inset-0 sm:hidden"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(18,55,43,0.95) 0%, rgba(18,55,43,0.85) 60%, rgba(18,55,43,0.5) 100%)',
                  }}
                  aria-hidden="true"
                />

                {/* Card content — rendered exclusively by React */}
                <div className="relative z-10 flex w-full items-center justify-between gap-3 p-3.5 sm:flex sm:flex-col sm:items-stretch sm:justify-end sm:p-4 sm:pt-28">
                  <div className="flex items-center gap-3 sm:block">
                    <Icon className="h-5 w-5 shrink-0 stroke-[1.75] text-gold sm:mb-2 sm:h-6 sm:w-6" />
                    <div>
                      <h2 className="font-sans text-base font-semibold leading-tight text-white sm:flex sm:min-h-[2.75rem] sm:items-end sm:text-lg">
                        {cardText.t}
                      </h2>
                      <p className="mt-0.5 text-[11px] leading-snug text-white/80 sm:hidden">
                        {cardText.s}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2 sm:mt-1.5">
                    <p className="hidden text-[11px] leading-snug text-white/80 sm:block">
                      {cardText.s}
                    </p>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
