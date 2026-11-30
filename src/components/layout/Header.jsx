import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Globe, Heart, Menu, X } from 'lucide-react';
import { Logo } from '../common/Logo.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDonationModal } from '../../context/DonationModalContext.jsx';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { openDonationModal } = useDonationModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap text-[12.5px] xl:text-[13.5px] font-medium transition-colors ${
      isActive ? 'text-forest underline decoration-gold decoration-2 underline-offset-8' : 'text-ink/80 hover:text-forest'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur-md">
      <div className="container-editorial flex h-[60px] items-center justify-between gap-2 px-3 sm:h-[69px] sm:px-4 lg:gap-4 lg:px-0">
        <Link to="/" className="min-w-0 shrink lg:shrink-0" onClick={() => setMobileOpen(false)}>
          <Logo className="h-[35px] w-[35px] sm:h-11 sm:w-11" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Main navigation">
          <NavLink to="/" className={navLinkClass} end>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t.nav.about}
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            {t.nav.projects}
          </NavLink>

          {/* Education & Wellness Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium text-ink/80 hover:text-forest xl:text-sm"
            >
              {t.nav.educationWellness}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-56 rounded-md border border-forest/10 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              <Link
                to="/courses"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.allCourses}
              </Link>
              <Link
                to="/yoga-classes"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.yogaClasses}
              </Link>
              <Link
                to="/courses?category=Workshops"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.workshops}
              </Link>
              <Link
                to="/courses?category=Siddha"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.siddhaLearning}
              </Link>
            </div>
          </div>

          {/* More Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium text-ink/80 hover:text-forest xl:text-sm"
            >
              {t.nav.more}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 w-64 rounded-md border border-forest/10 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              <Link
                to="/#social-initiatives"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.socialInitiatives}
              </Link>
              <Link
                to="/research"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.researchPage}
              </Link>
              <Link
                to="/siddha-catalogue"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.catalogue}
              </Link>
              <Link
                to="/gallery"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.gallery}
              </Link>
              <Link
                to="/get-involved"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.getInvolved}
              </Link>
              <Link
                to="/contact"
                className="block px-4 py-2 text-sm text-ink hover:bg-ivory hover:text-forest"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-forest/20 px-2 py-1.5 text-xs font-medium text-forest hover:bg-ivory"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            {lang === 'en' ? 'EN / ML' : 'ML / EN'}
          </button>
          <button
            type="button"
            onClick={() => openDonationModal()}
            className="btn-gold shrink-0 whitespace-nowrap px-3 py-1.5 text-xs xl:px-4 xl:py-2 xl:text-[13px]"
          >
            <Heart className="h-3.5 w-3.5 shrink-0" />
            {t.nav.donateNow}
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => openDonationModal()}
            className="inline-flex h-[33px] shrink-0 items-center gap-1 rounded-[6px] bg-gold px-2 text-[10.5px] font-semibold text-ink hover:bg-gold-hover sm:h-[38px] sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            <Heart className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            <span className="whitespace-nowrap">Donate</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-[6px] border border-forest/20 text-forest hover:bg-ivory sm:h-10 sm:w-10"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-[17px] w-[17px] sm:h-5 sm:w-5" /> : <Menu className="h-[17px] w-[17px] sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-out Navigation */}
      {mobileOpen && (
        <div className="border-t border-forest/10 bg-white lg:hidden">
          <nav className="container-editorial flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {[
              { to: '/', label: t.nav.home },
              { to: '/about', label: t.nav.about },
              { to: '/projects', label: t.nav.projects },
              { to: '/#social-initiatives', label: t.nav.socialInitiatives },
              { to: '/courses', label: t.nav.allCourses },
              { to: '/yoga-classes', label: t.nav.yogaClasses },
              { to: '/research', label: t.nav.researchPage },
              { to: '/siddha-catalogue', label: t.nav.catalogue },
              { to: '/gallery', label: t.nav.gallery },
              { to: '/get-involved', label: t.nav.getInvolved },
              { to: '/contact', label: t.nav.contact },
              { to: '/donate', label: t.nav.donateNow },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-medium ${
                    isActive ? 'bg-forest text-white' : 'text-ink hover:bg-ivory'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 flex items-center justify-between border-t border-forest/10 pt-3">
              <span className="text-xs text-muted">Language</span>
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
                className="inline-flex items-center gap-1.5 rounded-md border border-forest/20 px-3 py-1.5 text-xs font-medium text-forest"
              >
                <Globe className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Switch to Malayalam' : 'Switch to English'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
