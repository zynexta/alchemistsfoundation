import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Heart, Info, Leaf, Sprout, Target, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

const HERO_CARDS = [
  {
    key: 'initiatives',
    to: '/#social-initiatives',
    icon: Users,
    bg: '/hero-social-initiatives.webp',
  },
  {
    key: 'projects',
    to: '/projects',
    icon: Sprout,
    bg: '/hero-our-projects.webp',
  },
  {
    key: 'support',
    to: '/donate',
    icon: Heart,
    bg: '/hero-support-mission.webp',
  },
];

const HERO_PILLARS = [
  {
    key: 'vision',
    to: '/about',
    icon: Info,
  },
  {
    key: 'mission',
    to: '/#our-vision',
    icon: Target,
  },
  {
    key: 'purpose',
    to: '/courses',
    icon: BookOpen,
  },
];

export function FallbackHero() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();

  const cardContent = {
    initiatives: {
      title: t.hero.cards.initiativesTitle,
      sub: t.hero.cards.initiativesSub,
    },
    projects: {
      title: t.hero.cards.projectsTitle,
      sub: t.hero.cards.projectsSub,
    },
    support: {
      title: t.hero.cards.supportTitle,
      sub: t.hero.cards.supportSub,
    },
  };

  const pillarLabels = {
    vision: t.hero.pillars?.vision || 'ABOUT US',
    mission: t.hero.pillars?.mission || 'OUR VISION',
    purpose: t.hero.pillars?.purpose || 'OUR COURSES',
  };

  const handleHashClick = (e, to) => {
    if (to.startsWith('/#') && window.location.pathname === '/') {
      e.preventDefault();
      const targetEl = document.getElementById(to.slice(2));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', to);
    }
  };

  return (
    <section
      aria-label="Academy of Alchemists Foundation Hero"
      className="relative w-full overflow-x-clip bg-[#052D1B] text-white"
    >
      {/* =====================================================================
          DESKTOP HERO (lg: 1024px+)
          Wider 1600px container (~7-8% horizontal padding), left-aligned content
          + 3 feature cards, right-positioned garden image with full wooden
          nameboard visible above the organic bottom wave.
         ===================================================================== */}
      <div className="relative hidden lg:flex lg:flex-col">
        {/* Upper Main Hero Stage (compact content-driven height) */}
        <div className="relative flex min-h-[560px] items-center xl:min-h-[600px]">
          {/* Right-Positioned Garden Image Layer (no bottom cropping of nameboard) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 top-0 w-[68%] overflow-hidden xl:w-[64%]"
          >
            <img
              src="/hero-banner.webp"
              alt="Academy of Alchemists Foundation campus garden with Buddha statue, Kerala building, and wooden nameboard"
              loading="eager"
              fetchpriority="high"
              className="h-full w-full object-cover object-[62%_bottom] xl:object-[right_bottom]"
            />
          </div>

          {/* Smooth Dark Forest-Green Gradient blending left content area into garden photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #032417 0%, #052D1B 32%, rgba(5, 45, 27, 0.94) 42%, rgba(5, 45, 27, 0.58) 54%, rgba(5, 45, 27, 0.14) 66%, transparent 78%)',
            }}
          />

          {/* Wide Left-Aligned Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[7%] pb-10 pt-8 xl:px-[7.5%] xl:pb-12 xl:pt-10">
            <div className="max-w-[610px] xl:max-w-[660px]">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FFD21F] xl:text-[12px]">
                <Leaf className="h-4 w-4 shrink-0 text-[#FFD21F]" />
                <span>{t.hero.eyebrow}</span>
              </div>

              {/* Main Heading */}
              <h1 className="mt-2.5 font-sans text-[42px] font-bold leading-[1.08] tracking-[-0.02em] text-white xl:text-[52px]">
                <span className="block">{t.hero.headlineTop}</span>
                <span className="mt-0.5 block italic text-[#FFD21F]">{t.hero.headlineGold}</span>
              </h1>

              {/* Description */}
              <p className="mt-2.5 max-w-[520px] text-[15px] font-normal leading-[1.55] text-white/90 xl:text-[16px]">
                {t.hero.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openDonationModal()}
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#FFD21F] px-6 text-[15px] font-semibold text-[#052D1B] shadow-sm transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:ring-offset-2 focus:ring-offset-[#052D1B]"
                >
                  <Heart className="h-[18px] w-[18px] shrink-0" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <Link
                  to="/projects"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] border border-white/35 bg-[#052D1B]/60 px-6 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-[#052D1B]/85"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-[18px] w-[18px] shrink-0" />
                </Link>
              </div>

              {/* Restored Three Feature Cards in Single Horizontal Row */}
              <div className="mt-5 grid grid-cols-3 gap-4">
                {HERO_CARDS.map(({ key, to, icon: Icon, bg }) => (
                  <Link
                    key={key}
                    to={to}
                    onClick={(e) => handleHashClick(e, to)}
                    className="hero-feature-card group relative flex min-h-[116px] cursor-pointer flex-col justify-start overflow-hidden rounded-[18px] p-3.5 active:scale-[0.98] xl:min-h-[124px] xl:p-4"
                  >
                    <img
                      src={bg}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(155deg, rgba(6, 42, 25, 0.86) 0%, rgba(5, 45, 27, 0.76) 55%, rgba(6, 42, 25, 0.88) 100%)',
                      }}
                    />
                    <div className="relative mb-1.5 flex w-full items-center justify-between">
                      <Icon className="h-6 w-6 shrink-0 stroke-[1.8] text-[#FFD21F]" />
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFD21F] transition-all duration-200 group-hover:border-[#FFD21F]/60 group-hover:bg-[#FFD21F] group-hover:text-[#052D1B]">
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
                      </span>
                    </div>
                    <h2 className="relative font-sans text-[15px] font-bold leading-snug text-white transition-colors group-hover:text-[#FFD21F] xl:text-[16px]">
                      {cardContent[key].title}
                    </h2>
                    <p className="relative mt-1 text-[12px] font-normal leading-snug text-white/85 xl:text-[12.5px]">
                      {cardContent[key].sub}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Organic Olive-Green & White Bottom Wave (gently trims bottom grass edge only) */}
        <div className="relative z-10 -mb-px -mt-6 w-full leading-none xl:-mt-7">
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="block h-[38px] w-full xl:h-[46px]"
            aria-hidden="true"
          >
            {/* Subtle olive-green accent layer behind white wave */}
            <path
              d="M0,46 C260,6 520,14 820,42 C1080,66 1280,50 1440,28 L1440,84 L0,84 Z"
              fill="#64812B"
            />
            {/* Smooth organic white wave */}
            <path
              d="M0,60 C260,18 530,26 830,52 C1090,74 1290,62 1440,42 L1440,85 L0,85 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* White Vision / Mission / Purpose Strip */}
        <div className="relative z-10 -mt-px border-b border-forest/10 bg-white pb-4 pt-1">
          <div className="mx-auto max-w-[1600px] px-[7%] xl:px-[7.5%]">
            <div className="grid grid-cols-3 divide-x divide-[#052D1B]/15">
              {HERO_PILLARS.map(({ key, to, icon: Icon }) => (
                <Link
                  key={key}
                  to={to}
                  onClick={(e) => handleHashClick(e, to)}
                  className="group flex flex-col items-center justify-center gap-1.5 px-4 py-1 text-center transition-colors hover:bg-ivory/50"
                >
                  <Icon className="h-6 w-6 stroke-[1.8] text-[#FFD21F] transition-transform duration-200 group-hover:scale-110" />
                  <span className="font-sans text-[14px] font-bold uppercase tracking-[0.06em] text-[#052D1B] xl:text-[15px]">
                    {pillarLabels[key]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET HERO (< 1024px)
          Exact order:
          1. Eyebrow, Heading, Description, CTA Buttons (solid dark forest green)
          2. Academy garden image (complete Buddha, building & wooden nameboard)
          3. Three original feature cards in 1 horizontal 3-column row
          4. Olive-green + white wave -> Vision / Mission / Purpose 3-col strip
         ===================================================================== */}
      <div className="lg:hidden">
        {/* Top Solid Dark Forest-Green Content Area */}
        <div className="bg-gradient-to-b from-[#032417] to-[#052D1B] px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-6">
          <div className="mx-auto max-w-3xl">
            {/* Eyebrow */}
            <div className="flex items-start gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#FFD21F] sm:items-center sm:text-[12px]">
              <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD21F] sm:mt-0 sm:h-4 sm:w-4" />
              <span className="leading-snug">{t.hero.eyebrow}</span>
            </div>

            {/* Heading */}
            <h1 className="mt-2 font-sans text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-white min-[375px]:text-[32px] min-[410px]:text-[35px] sm:mt-2.5 sm:text-[40px]">
              <span className="block">{t.hero.headlineTop}</span>
              <span className="mt-0.5 block italic text-[#FFD21F]">{t.hero.headlineGold}</span>
            </h1>

            {/* Description */}
            <p className="mt-2.5 text-[13.5px] font-normal leading-[1.55] text-white/90 sm:mt-3 sm:text-[15px]">
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons: Single horizontal row on Mobile & Tablet */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => openDonationModal()}
                className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#FFD21F] px-2.5 text-[11.5px] font-semibold text-[#052D1B] shadow-sm transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#FFD21F] min-[375px]:text-[12px] min-[390px]:px-3.5 min-[390px]:text-[12.5px] sm:h-[44px] sm:w-auto sm:gap-2 sm:px-7 sm:text-[15px]"
              >
                <Heart className="h-[14px] w-[14px] shrink-0 sm:h-[17px] sm:w-[17px]" />
                <span>{t.hero.primaryCta}</span>
              </button>
              <Link
                to="/projects"
                className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] border border-white/35 bg-[#052D1B]/60 px-2.5 text-[11.5px] font-medium text-white transition-colors hover:border-white/65 hover:bg-[#052D1B]/90 min-[375px]:text-[12px] min-[390px]:px-3.5 min-[390px]:text-[12.5px] sm:h-[44px] sm:w-auto sm:gap-2 sm:px-7 sm:text-[15px]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-[14px] w-[14px] shrink-0 sm:h-[17px] sm:w-[17px]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Academy Garden Image (full Buddha statue, building & wooden nameboard) */}
        <div className="relative w-full overflow-hidden bg-[#052D1B]">
          <img
            src="/hero-banner-mobile.webp"
            alt="Academy of Alchemists Foundation campus garden with Buddha statue, Kerala building, and wooden nameboard"
            loading="eager"
            fetchpriority="high"
            className="block aspect-[991/768] w-full object-cover object-center sm:aspect-[16/9]"
          />
          {/* Smooth top gradient blending dark forest green into the garden photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 sm:h-16"
            style={{
              background:
                'linear-gradient(180deg, #052D1B 0%, rgba(5, 45, 27, 0.55) 45%, transparent 100%)',
            }}
          />
          {/* Smooth bottom gradient into dark green container for the 3 feature cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-14"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(5, 45, 27, 0.65) 60%, #052D1B 100%)',
            }}
          />
        </div>

        {/* Three Original Feature Cards in Single Horizontal 3-Column Row */}
        <div className="bg-[#052D1B] px-3 pb-4 pt-2 sm:px-8 sm:pb-5 sm:pt-3">
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-2 sm:gap-4">
            {HERO_CARDS.map(({ key, to, icon: Icon, bg }) => (
              <Link
                key={key}
                to={to}
                onClick={(e) => handleHashClick(e, to)}
                className="hero-feature-card hero-feature-card--mobile group relative flex cursor-pointer flex-col justify-start overflow-hidden active:scale-[0.98] sm:min-h-[116px] sm:rounded-[16px] sm:p-3.5"
              >
                <img
                  src={bg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(6, 42, 25, 0.86) 0%, rgba(5, 45, 27, 0.76) 55%, rgba(6, 42, 25, 0.88) 100%)',
                  }}
                />
                <div className="relative mb-1.5 flex w-full items-center justify-between sm:mb-2">
                  <Icon className="h-[18px] w-[18px] shrink-0 stroke-[1.8] text-[#FFD21F] sm:h-6 sm:w-6" />
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFD21F] transition-all duration-200 group-hover:border-[#FFD21F]/60 group-hover:bg-[#FFD21F] group-hover:text-[#052D1B] sm:h-6 sm:w-6">
                    <ArrowUpRight className="h-3 w-3 stroke-[2.2] sm:h-3.5 sm:w-3.5" />
                  </span>
                </div>
                <h2 className="relative font-sans font-semibold text-white transition-colors group-hover:text-[#FFD21F]">
                  {cardContent[key].title}
                </h2>
                <p className="relative mt-1 font-normal text-white/85">
                  {cardContent[key].sub}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Organic Olive-Green & White Wave Transition */}
        <div className="relative -mb-px w-full bg-[#052D1B] leading-none">
          <svg
            viewBox="0 0 768 44"
            preserveAspectRatio="none"
            className="block h-5 w-full sm:h-7"
            aria-hidden="true"
          >
            <path
              d="M0,24 C180,2 380,6 560,22 C660,32 720,26 768,16 L768,44 L0,44 Z"
              fill="#64812B"
            />
            <path
              d="M0,32 C190,10 390,14 570,30 C670,39 730,34 768,26 L768,45 L0,45 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* White Vision / Mission / Purpose 3-Column Section */}
        <div className="relative z-10 -mt-px border-b border-forest/10 bg-white px-2 pb-3.5 pt-1 sm:px-6 sm:pb-4 sm:pt-1.5">
          <div className="mx-auto grid max-w-3xl grid-cols-3 divide-x divide-[#052D1B]/15">
            {HERO_PILLARS.map(({ key, to, icon: Icon }) => (
              <Link
                key={key}
                to={to}
                onClick={(e) => handleHashClick(e, to)}
                className="flex flex-col items-center justify-center gap-1 px-1.5 py-1 text-center transition-colors active:bg-ivory/60 sm:gap-1.5 sm:px-4 sm:py-1.5"
              >
                <Icon className="h-5 w-5 shrink-0 stroke-[1.8] text-[#FFD21F] sm:h-6 sm:w-6" />
                <span className="font-sans text-[9.5px] font-bold uppercase leading-tight tracking-[0.04em] text-[#052D1B] min-[375px]:text-[10.5px] sm:text-[13px]">
                  {pillarLabels[key]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
