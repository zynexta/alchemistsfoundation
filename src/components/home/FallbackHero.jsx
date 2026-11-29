import { Link } from 'react-router-dom';
import { ArrowRight, HandHeart, Heart, Leaf, Sprout } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

const HERO_CARDS = [
  {
    key: 'initiatives',
    to: '/#social-initiatives',
    icon: HandHeart,
    image: '/hero-social-initiatives.webp',
  },
  {
    key: 'projects',
    to: '/projects',
    icon: Sprout,
    image: '/hero-our-projects.webp',
  },
  {
    key: 'support',
    to: '/donate',
    icon: Heart,
    image: '/hero-support-mission.webp',
  },
];

export function FallbackHero() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();

  return (
    <section className="relative w-full overflow-hidden border-b border-forest/15 bg-forest-dark text-white lg:flex lg:min-h-[600px] lg:items-center">
      {/* Social-Service Hero Background Image with directional readability gradient */}
      <img
        src="/hero-banner.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchpriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] sm:object-center"
      />
      {/* Mobile vertical gradient overlay for strong top text contrast & natural lower image visibility */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 35, 25, 0.84) 0%, rgba(7, 35, 25, 0.76) 35%, rgba(7, 35, 25, 0.48) 65%, rgba(7, 35, 25, 0.32) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Desktop directional gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0E261E]/95 via-[#14362B]/80 to-[#102C23]/30 lg:block"
        aria-hidden="true"
      />

      <div className="container-editorial relative w-full pt-[52px] pb-8 sm:py-20 lg:py-28">
        <div className="grid w-full items-center gap-6 sm:gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex items-start gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold sm:items-center sm:gap-2.5 sm:text-xs sm:tracking-[0.16em]">
              <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold sm:mt-0 sm:h-4 sm:w-4" />
              <span className="leading-snug">{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-serif text-[clamp(1.5rem,6.2vw,2.25rem)] font-bold leading-[1.18] tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.75rem]">
              {t.hero.headlineTop}
              <span className="mt-1 block italic text-gold">{t.hero.headlineGold}</span>
            </h1>

            <p className="max-w-xl !text-[14px] font-normal leading-[1.6] text-white/95 drop-shadow-sm sm:!text-base">
              {t.hero.subtitle}
            </p>

            <p className="!text-[12px] font-medium leading-snug text-white/90 drop-shadow-sm">
              {t.hero.badge}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => openDonationModal()}
                className="btn-gold min-h-[44px] w-full justify-center whitespace-nowrap px-3 py-2.5 text-[12.5px] min-[390px]:px-4 min-[390px]:text-[13.5px] sm:w-auto sm:px-6 sm:py-3 sm:text-base"
              >
                <Heart className="h-4 w-4 shrink-0" />
                <span>{t.hero.primaryCta}</span>
              </button>
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-white/40 bg-[#0F2C22]/85 px-3 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-white/10 min-[390px]:px-4 min-[390px]:text-[13.5px] sm:w-auto sm:gap-2 sm:bg-forest-dark/40 sm:px-5 sm:py-3 sm:text-base"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Right Interactive Cards */}
          <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-6">
            {HERO_CARDS.map(({ key, to, icon: Icon, image }) => {
              const cardText =
                key === 'initiatives'
                  ? { title: t.hero.cards.initiativesTitle, sub: t.hero.cards.initiativesSub }
                  : key === 'projects'
                    ? { title: t.hero.cards.projectsTitle, sub: t.hero.cards.projectsSub }
                    : { title: t.hero.cards.supportTitle, sub: t.hero.cards.supportSub };

              return (
                <Link
                  key={key}
                  to={to}
                  className="group relative flex min-h-[92px] w-full min-w-0 flex-col justify-center overflow-hidden rounded-xl border border-gold/35 bg-[#12372B] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 sm:min-h-[268px] sm:justify-end sm:rounded-2xl sm:border-white/45"
                >
                  {/* Card Background Image */}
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
                  {/* Mobile horizontal overlay for controlled image visibility & readability */}
                  <div
                    className="pointer-events-none absolute inset-0 sm:hidden"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(7, 35, 25, 0.90) 0%, rgba(7, 35, 25, 0.78) 58%, rgba(7, 35, 25, 0.42) 100%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Card content: 3-column CSS Grid on mobile, vertical stack on sm+ */}
                  <div className="relative z-10 grid w-full grid-cols-[auto_1fr_auto] items-center gap-3.5 p-4 sm:flex sm:flex-col sm:items-stretch sm:justify-end sm:gap-0 sm:p-4 sm:pt-28">
                    <Icon className="h-5 w-5 shrink-0 stroke-[1.75] text-gold sm:mb-2 sm:h-6 sm:w-6" />

                    <div className="min-w-0">
                      <h2 className="font-sans !text-[16px] font-bold leading-snug text-white sm:flex sm:min-h-[2.75rem] sm:items-end sm:!text-lg">
                        {cardText.title}
                      </h2>
                      <p className="mt-1 !text-[13px] leading-snug text-white/85 sm:hidden">
                        {cardText.sub}
                      </p>
                    </div>

                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:hidden">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>

                    <div className="hidden items-end justify-between gap-2 sm:mt-1.5 sm:flex">
                      <p className="!text-[11px] leading-snug text-white/80">
                        {cardText.sub}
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
