import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, Sprout, Users } from 'lucide-react';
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

export function FallbackHero() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();

  return (
    <section className="relative w-full overflow-x-clip border-b border-forest/15 bg-[#062818] text-white lg:flex lg:min-h-[540px] lg:items-center">

      {/* ── MOBILE / TABLET background image ── */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden sm:h-[500px] lg:hidden"
        aria-hidden="true"
      >
        <img
          src="/hero-banner-mobile.webp"
          alt=""
          loading="eager"
          fetchpriority="high"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        {/* Top: very light so photo is clearly visible in top 180–220px */}
        {/* Bottom: fades hard into dark content area */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg,' +
              'rgba(5,35,20,0.18) 0%,' +
              'rgba(5,35,20,0.10) 20%,' +
              'rgba(5,35,20,0.22) 42%,' +
              'rgba(5,35,20,0.68) 60%,' +
              'rgba(6,40,24,0.94) 76%,' +
              'rgba(6,40,24,1.00) 88%)',
          }}
        />
      </div>

      {/* ── DESKTOP background image ── (untouched) */}
      <img
        src="/hero-banner.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchpriority="high"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[right_center] lg:block"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg,rgba(6,40,24,0.96) 0%,rgba(6,40,24,0.86) 26%,rgba(6,40,24,0.48) 46%,rgba(6,40,24,0.08) 66%,transparent 86%)',
        }}
        aria-hidden="true"
      />

      {/* ── CONTENT ── */}
      <div className="container-editorial relative w-full px-4 pb-7 pt-[210px] sm:px-6 sm:pb-10 sm:pt-[230px] lg:px-0 lg:py-12">
        <div className="w-full lg:max-w-[740px]">

          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[1.8px] text-gold sm:text-[12px]">
            <Leaf className="h-[15px] w-[15px] shrink-0 text-gold sm:h-[17px] sm:w-[17px]" />
            <span className="leading-snug">{t.hero.eyebrow}</span>
          </div>

          {/* Main Heading */}
          <h1 className="mt-3 font-sans text-[26px] font-bold leading-[1.12] tracking-tight text-white min-[360px]:text-[28px] min-[390px]:text-[30px] sm:text-4xl lg:text-[50px] lg:tracking-[-1.5px] xl:text-[52px]">
            <span className="block lg:whitespace-nowrap">{t.hero.headlineTop}</span>
            <span className="mt-[4px] block italic text-gold lg:whitespace-nowrap">{t.hero.headlineGold}</span>
          </h1>

          {/* Description */}
          <p className="hero-description mt-3 max-w-[620px] sm:mt-[18px]">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons — always 2-col on mobile */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => openDonationModal()}
              className="inline-flex h-[42px] w-full items-center justify-center gap-[5px] overflow-hidden rounded-[8px] bg-gold px-2 text-[11px] font-semibold text-ink transition-all hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 min-[360px]:text-[11.5px] min-[390px]:px-3 min-[390px]:text-[12px] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[14px] lg:h-[49px] lg:px-6 lg:text-[15px]"
            >
              <Heart className="h-[13px] w-[13px] shrink-0 sm:h-[16px] sm:w-[16px] lg:h-[18px] lg:w-[18px]" />
              <span className="whitespace-nowrap">{t.hero.primaryCta}</span>
            </button>
            <Link
              to="/projects"
              className="inline-flex h-[42px] w-full items-center justify-center gap-[5px] overflow-hidden rounded-[8px] border border-white/30 bg-[#0c281c]/65 px-2 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-[#123726]/80 min-[360px]:text-[11.5px] min-[390px]:px-3 min-[390px]:text-[12px] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[14px] lg:h-[49px] lg:px-6 lg:text-[15px]"
            >
              <span className="whitespace-nowrap">{t.hero.secondaryCta}</span>
              <ArrowRight className="h-[13px] w-[13px] shrink-0 sm:h-[16px] sm:w-[16px] lg:h-[18px] lg:w-[18px]" />
            </Link>
          </div>

          {/* Three compact feature cards — always 3-col grid on mobile */}
          <div className="mt-5 grid w-full min-w-0 grid-cols-3 gap-[6px] sm:mt-7 sm:max-w-[720px] sm:gap-4 lg:grid-cols-3">
            {HERO_CARDS.map(({ key, to, icon: Icon, bg }) => {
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
                  className="hero-feature-card hero-feature-card--mobile relative flex w-full min-w-0 flex-col items-center justify-start overflow-hidden p-[9px] text-center sm:min-h-[156px] sm:items-start sm:p-5 sm:text-left"
                >
                  {/* Card background image with dark overlay */}
                  <img
                    src={bg}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Dark green overlay on top of image */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(160deg,rgba(8,38,22,0.82) 0%,rgba(10,42,26,0.72) 60%,rgba(12,48,30,0.80) 100%)',
                    }}
                  />
                  {/* Card content — above overlay */}
                  <Icon className="relative mb-2 h-[22px] w-[22px] shrink-0 stroke-[1.7] text-gold sm:mb-3 sm:h-[26px] sm:w-[26px]" />
                  <h2 className="hero-card-title relative font-sans text-[10px] font-semibold leading-[1.3] text-white min-[360px]:text-[10.5px] min-[390px]:text-[11px] sm:text-[17px]">
                    {cardText.title}
                  </h2>
                  {/* Description: hidden on mobile, visible on sm+ */}
                  <p className="relative mt-2 hidden sm:block">{cardText.sub}</p>
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
