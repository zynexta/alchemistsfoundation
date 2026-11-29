import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Heart,
  Leaf,
  Sprout,
  Users,
  Building2,
  Handshake,
} from 'lucide-react';
import { Seo } from '../components/common/Seo.jsx';
import { HomepageCarousel } from '../components/home/HomepageCarousel.jsx';
import { YogaSection } from '../components/home/YogaSection.jsx';
import {
  CORE_PILLARS,
  FOUNDATION,
  PROPOSED_CAMPUS,
} from '../data/foundation.js';
import { PROJECTS } from '../data/projects.js';
import { COURSES } from '../data/courses.js';
import { GALLERY_ITEMS } from '../data/gallery.js';
import { publicApi } from '../api/publicApi.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useDonationModal } from '../context/DonationModalContext.jsx';

const PILLAR_ICONS = {
  'traditional-knowledge': BookOpen,
  'community-wellness': Users,
  'sustainable-agroforestry': Sprout,
};

export function HomePage() {
  const { t } = useLanguage();
  const { openDonationModal } = useDonationModal();
  const [galleryPreview, setGalleryPreview] = useState(GALLERY_ITEMS.slice(0, 3));

  useEffect(() => {
    publicApi
      .getGallery()
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setGalleryPreview(d.items.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <Seo
        title="Home"
        description={`${FOUNDATION.name} — ${FOUNDATION.tagline}. Section 8 Not-for-Profit Foundation in Thrissur, Kerala.`}
        canonicalPath="/"
      />

      {/* 2. Dynamic Three-Poster Carousel (with static fallback hero) */}
      <HomepageCarousel />

      {/* 3. About Our Foundation */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                {FOUNDATION.legalType}
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.introHeading}
              </h2>
              <p className="text-base leading-relaxed text-ink/85">{t.home.introP1}</p>
              <p className="text-base leading-relaxed text-muted">{t.home.introP2}</p>
              <div className="pt-2">
                <Link to="/about" className="btn-primary">
                  {t.sections.introCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-forest/15 bg-ivory p-8">
                <Leaf className="h-8 w-8 text-leaf" />
                <blockquote className="mt-4 font-serif text-xl italic leading-snug text-forest sm:text-2xl">
                  “{t.home.introQuote}”
                </blockquote>
                <div className="mt-6 border-t border-forest/10 pt-4 text-xs text-muted">
                  <div>{FOUNDATION.location}</div>
                  <div className="mt-1">{FOUNDATION.legalNote}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dynamic Upcoming Yoga Classes */}
      <YogaSection />

      {/* 5. Three Core Pillars (Equal Visual Importance) */}
      <section className="border-y border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              {t.home.mandateEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              {t.sections.pillarsHeading}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Leaf;
              return (
                <div
                  key={pillar.id}
                  style={{ top: `${76 + idx * 14}px` }}
                  className="sticky flex flex-col justify-between rounded-lg border border-forest/15 bg-white p-7 shadow-md transition-shadow hover:shadow-md md:static md:shadow-none"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-forest/10 text-forest">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-leaf">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-forest/10 pt-4">
                    <Link
                      to={pillar.link}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf"
                    >
                      {pillar.linkLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Projects */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                {t.home.initiativesEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.projectsHeading}
              </h2>
            </div>
            <Link to="/projects" className="btn-outline">
              {t.sections.projectsCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-lg border border-forest/15 bg-ivory/60 p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                    {project.status}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-forest">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortIntro}</p>
                </div>
                <div className="mt-5 pt-2">
                  <Link
                    to={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-forest hover:text-leaf"
                  >
                    Read Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Proposed Integrated Campus */}
      <section className="border-y border-forest/10 bg-forest py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-medium text-gold">
                <Building2 className="h-3.5 w-3.5" />
                <span>{PROPOSED_CAMPUS.location}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                {PROPOSED_CAMPUS.title}
              </h2>
              <p className="text-xs font-medium uppercase tracking-wider text-gold">
                {PROPOSED_CAMPUS.statusBadge}
              </p>
              <p className="text-sm leading-relaxed text-white/85">{PROPOSED_CAMPUS.summary}</p>
              <p className="rounded-md border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-white/75">
                {PROPOSED_CAMPUS.disclaimer}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PROPOSED_CAMPUS.facilities.map((fac, idx) => (
                <div
                  key={fac.name}
                  style={{ top: `${76 + idx * 14}px` }}
                  className="sticky rounded-lg border border-white/20 bg-[#173E2E] p-5 shadow-lg sm:static sm:border-white/15 sm:bg-white/5 sm:shadow-none"
                >
                  <h3 className="font-serif text-lg font-semibold text-gold">{fac.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{fac.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Courses and Training */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                12 Structured Programmes
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.coursesHeading}
              </h2>
            </div>
            <Link to="/courses" className="btn-outline">
              {t.sections.coursesCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.slice(0, 4).map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-forest/15 bg-white p-6 transition-all hover:border-forest/40 hover:shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                    {course.category}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-forest group-hover:text-leaf">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{course.shortDescription}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-forest">
                  Programme Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Donation and Support Our Mission */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-editorial">
          <div className="rounded-2xl border border-forest/15 bg-white p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Charitable Support
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.supportHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {t.home.supportSub}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openDonationModal()}
                  className="btn-gold px-7 py-3 text-base"
                >
                  <Heart className="h-4 w-4" />
                  {t.sections.supportCta}
                </button>
                <Link to="/donate" className="btn-outline px-6 py-3 text-base">
                  Donation Transparency
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Gallery Preview */}
      <section className="border-t border-forest/10 bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Moments & Activities
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.galleryHeading}
              </h2>
            </div>
            <Link to="/gallery" className="btn-outline">
              {t.sections.galleryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPreview.map((item) => {
              const src = item.imageUrl || item.mediaUrl;
              return (
                <Link
                  key={item._id || item.id}
                  to="/gallery"
                  className="group overflow-hidden rounded-lg border border-forest/15 bg-ivory p-5"
                >
                  <div className="flex h-44 items-center justify-center overflow-hidden rounded bg-forest/5">
                    {src ? (
                      <img
                        src={src}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <Leaf className="h-10 w-10 text-leaf/50" />
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-forest group-hover:text-leaf">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link to="/gallery" className="btn-primary">
              Explore More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Get Involved and CSR Partnership */}
      <section className="border-t border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                <Handshake className="h-4 w-4" />
                <span>Collaborate With Us</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {t.sections.involvedHeading}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {t.home.involvedSub}
              </p>
              <Link to="/get-involved" className="btn-primary">
                Explore Collaboration Opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {[
                'Volunteering',
                'CSR Partnerships',
                'Institutional Collaboration',
                'Knowledge Exchange',
                'Project Sponsorship',
              ].map((opp) => (
                <div
                  key={opp}
                  className="rounded-lg border border-forest/15 bg-white px-5 py-4 font-serif text-lg font-semibold text-forest"
                >
                  {opp}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

