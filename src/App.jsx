import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AstronautIllustration } from './components/AstronautIllustration';
import { CosmicBackdrop } from './components/CosmicBackdrop';
import { downloadCv } from './downloadCv';
import { EarthGlobeIllustration } from './components/EarthGlobeIllustration';
import { GlassProjectCard } from './components/GlassProjectCard';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { CONTACT_CONFIG, PROJECTS } from './data/portfolio';

export default function App() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [scrollY, setScrollY] = useState(0);
  const [viewportH, setViewportH] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900
  );
  const [activeSection, setActiveSection] = useState('home');
  const [copied, setCopied] = useState(false);
  const [previewProject, setPreviewProject] = useState(null);

  const homeRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const copyTimerRef = useRef(null);
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const linkRefs = useRef(new Map());
  const pillPlaced = useRef(false);
  const navIntentRef = useRef(null);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotionChange);

    const onResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      setViewportH(window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });
    const releaseNavIntent = () => {
      navIntentRef.current = null;
    };
    window.addEventListener('wheel', releaseNavIntent, { passive: true });
    window.addEventListener('touchmove', releaseNavIntent, { passive: true });

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', releaseNavIntent);
      window.removeEventListener('touchmove', releaseNavIntent);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isDesktop && !reducedMotion) {
      let raf = 0;
      const handleScroll = () => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const vh = window.innerHeight || 900;
          setScrollY(y);
          const intent = navIntentRef.current;
          if (intent) {
            const marker = document.getElementById(`snap-${intent}`);
            const arrived = marker ? Math.abs(marker.getBoundingClientRect().top) < 12 : false;
            if (arrived) navIntentRef.current = null;
            else {
              raf = 0;
              return;
            }
          }
          if (y < vh * 0.5) setActiveSection('home');
          else if (y < vh * 1.5) setActiveSection('projects');
          else setActiveSection('contact');
          raf = 0;
        });
      };
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', handleScroll);
        if (raf) window.cancelAnimationFrame(raf);
      };
    }

    const sections = [
      { id: 'home', el: homeRef.current },
      { id: 'projects', el: projectsRef.current },
      { id: 'contact', el: contactRef.current },
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const intent = navIntentRef.current;
        if (intent) {
          const marker = document.getElementById(`snap-${intent}`);
          const arrived = marker ? Math.abs(marker.getBoundingClientRect().top) < 12 : false;
          if (arrived) navIntentRef.current = null;
          else return;
        }
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-section');
          if (id) setActiveSection(id);
        }
      },
      { threshold: [0.25, 0.55] }
    );
    sections.forEach((s) => s.el && observer.observe(s.el));
    return () => observer.disconnect();
  }, [isDesktop, reducedMotion]);

  const scrollToSection = useCallback(
    (id) => {
      navIntentRef.current = reducedMotion ? null : id;
      setActiveSection(id);
      const marker = document.getElementById(`snap-${id}`);
      if (marker) {
        marker.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      const targetEl =
        id === 'home'
          ? homeRef.current
          : id === 'projects'
            ? projectsRef.current
            : contactRef.current;
      targetEl?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion]
  );

  const handleCopyEmail = async () => {
    if (!CONTACT_CONFIG.email) return;
    let success = false;
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      success = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_CONFIG.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }
    if (success) {
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const usePinnedDesktop = isDesktop && !reducedMotion;
  const vh = viewportH || 900;
  const p01 = usePinnedDesktop ? Math.min(1, Math.max(0, scrollY / vh)) : 0;
  const p12 = usePinnedDesktop ? Math.min(1, Math.max(0, (scrollY - vh) / vh)) : 0;

  const panel0Style = usePinnedDesktop
    ? {
        position: 'sticky',
        top: 0,
        zIndex: 10,
        transform: `scale(${1 - 0.05 * p01})`,
        opacity: 1 - p01,
        transformOrigin: 'center center',
      }
    : {
        position: 'relative',
        zIndex: 10,
      };

  const panel1Style = usePinnedDesktop
    ? {
        position: 'sticky',
        top: 0,
        zIndex: 20,
        transform: `scale(${1 - 0.05 * p12})`,
        opacity: p12 > 0 ? 1 - p12 : 1,
        transformOrigin: 'center center',
      }
    : {
        position: 'relative',
        zIndex: 20,
      };

  const panel2Style = {
    position: 'relative',
    zIndex: 30,
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    const place = (animate) => {
      const link = linkRefs.current.get(activeSection);
      if (!link) return;
      const x = link.offsetLeft;
      const y = link.offsetTop;
      const w = link.offsetWidth;
      const h = link.offsetHeight;
      const next = `${x},${y},${w},${h}`;
      if (pill.dataset.box === next) return;

      const motion = animate && !reducedMotion && pillPlaced.current;
      if (motion) {
        pill.style.transition = '';
        void pill.offsetWidth;
      } else {
        pill.style.transition = 'none';
      }
      pill.style.width = `${w}px`;
      pill.style.height = `${h}px`;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      pill.dataset.box = next;
      pillPlaced.current = true;
    };

    place(true);
    const observer = new ResizeObserver(() => place(false));
    observer.observe(nav);
    linkRefs.current.forEach((link) => {
      if (link) observer.observe(link);
    });
    return () => observer.disconnect();
  }, [activeSection, reducedMotion]);

  return (
    <div className="relative min-h-screen bg-navy text-dark-on-surface">
      <CosmicBackdrop reducedMotion={reducedMotion} />

      <header
        className="fixed inset-x-0 top-0 z-[80] flex justify-center px-gutter-sm pt-[max(12px,env(safe-area-inset-top))] pb-3 pointer-events-none max-md:bg-[#080F20] md:top-[max(16px,env(safe-area-inset-top))] md:bg-transparent md:pb-0 md:pt-0"
      >
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="glass-nav pointer-events-auto relative inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full"
        >
          <span ref={pillRef} className="nav-pill" aria-hidden="true" />
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  if (el) linkRefs.current.set(item.id, el);
                  else linkRefs.current.delete(item.id);
                }}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative z-[1] inline-flex items-center justify-center min-h-[44px] px-gutter-md sm:px-gutter-lg rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'text-on-ice'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </header>

      <main>
        <div className="snap-stop" id="snap-home" aria-hidden="true" />
        <section
          ref={homeRef}
          id="home"
          data-section="home"
          style={panel0Style}
          className="fit-screen min-h-screen md:h-dvh md:max-h-dvh md:overflow-hidden w-full bg-navy/85 flex flex-col justify-between px-gutter-lg md:px-gutter-xl pt-[104px] md:pt-[84px] pb-gutter-md md:pb-3"
        >
          <div className="max-w-6xl w-full mx-auto flex-1 min-h-0 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center w-full">
              <div className="md:col-span-7 flex flex-col gap-gutter-md order-1">
                <p className="font-title text-title-lg text-ice">
                  Hi, I&apos;m Aung Thet Paing.
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                  Full-Stack Developer
                </h1>
                <div className="flex flex-col gap-gutter-sm max-w-prose">
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    I&apos;m a Bristol-based software developer with a BSc (Hons) in Information Technology from UWE Bristol.
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    I enjoy turning everyday problems into practical software solutions. My interests span the entire development lifecycle, from designing user experiences and database structures to building APIs, implementing real-time communication and managing production deployments.
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    I&apos;m particularly interested in understanding how different technologies work together behind the scenes. Building and maintaining my own applications has taught me to think beyond writing code and consider security, scalability, reliability and user experience.
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    Currently, I&apos;m exploring artificial intelligence, system design and infrastructure, with the goal of building more intelligent and accessible applications.
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    I&apos;m naturally curious, enjoy experimenting with new technologies and believe the best way to learn is by building something real.
                  </p>
                </div>
                <div className="pt-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-sm text-status-emerald font-label text-label-lg">
                    <span className="w-2.5 h-2.5 rounded-full bg-status-emerald" aria-hidden="true" />
                    <span>Open to software engineering roles</span>
                  </span>
                </div>
              </div>

              <div className="md:col-span-5 flex items-center justify-center order-2">
                <AstronautIllustration reducedMotion={reducedMotion} />
              </div>
            </div>
          </div>

          <div className="hidden md:flex justify-center shrink-0 pt-gutter-sm">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              aria-label="Scroll to Selected projects"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full text-ice hover:bg-dark-surface-container-high transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>
        </section>

        <div className="snap-stop" id="snap-projects" aria-hidden="true" />
        <section
          ref={projectsRef}
          id="projects"
          data-section="projects"
          style={panel1Style}
          className="fit-screen min-h-screen md:h-dvh md:max-h-dvh md:overflow-hidden w-full bg-[#050914] md:bg-navy/45 md:backdrop-blur-[16px] relative flex flex-col justify-between px-gutter-lg md:px-gutter-xl pt-[104px] md:pt-[84px] pb-gutter-md md:pb-3"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 42% 52% at 28% 58%, rgba(124, 227, 182, 0.14) 0%, transparent 70%), radial-gradient(ellipse 42% 52% at 72% 58%, rgba(196, 181, 253, 0.14) 0%, transparent 70%)',
            }}
          />
          <div className="relative z-10 max-w-6xl w-full mx-auto flex-1 min-h-0 flex flex-col justify-center gap-gutter-lg md:gap-gutter-xl">
            <h2 className="shrink-0 font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Selected projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-xl items-stretch md:flex-1 md:min-h-0 md:grid-rows-[minmax(0,1fr)]">
              {PROJECTS.map((project) => (
                <GlassProjectCard
                  key={project.id}
                  project={project}
                  onPreviewClick={setPreviewProject}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 hidden md:flex justify-center shrink-0 pt-gutter-sm">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              aria-label="Scroll to Contact"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full text-ice hover:bg-dark-surface-container-high transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>
        </section>

        <div className="snap-stop" id="snap-contact" aria-hidden="true" />
        <section
          ref={contactRef}
          id="contact"
          data-section="contact"
          style={panel2Style}
          className="fit-screen min-h-screen md:h-dvh md:max-h-dvh md:overflow-hidden w-full bg-navy flex flex-col justify-between px-gutter-lg md:px-gutter-xl pt-[104px] md:pt-[84px] pb-gutter-md md:pb-3"
        >
          <div className="max-w-6xl w-full mx-auto flex-1 min-h-0 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center w-full">
              <div className="md:col-span-6 flex flex-col gap-gutter-md order-1">
                <p className="font-label text-label-sm tracking-widest uppercase text-ice">
                  {CONTACT_CONFIG.location}
                </p>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                  Let&apos;s connect.
                </h2>
                <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                  Have a role in mind or a question about my work? I&apos;d love to hear from you.
                </p>

                {CONTACT_CONFIG.email && (
                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="inline-flex items-center min-h-[44px] min-w-0 font-title text-title-lg text-ice hover:underline break-all"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded-full glass-surface font-label text-label-lg text-dark-on-surface hover:text-ice transition-colors duration-state-change whitespace-nowrap shrink-0"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-gutter-md">
                  <a
                    href={CONTACT_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] pr-gutter-md rounded-full text-dark-on-surface font-label text-label-lg hover:text-ice transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      north_east
                    </span>
                  </a>

                  {CONTACT_CONFIG.linkedinUrl && (
                    <a
                      href={CONTACT_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full text-dark-on-surface font-label text-label-lg hover:text-ice transition-colors duration-state-change whitespace-nowrap shrink-0"
                    >
                      <span>LinkedIn</span>
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        north_east
                      </span>
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <button
                    type="button"
                    onClick={downloadCv}
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-ice text-on-ice font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <span>Download CV</span>
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      arrow_downward
                    </span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-6 flex items-center justify-center order-2">
                <EarthGlobeIllustration reducedMotion={reducedMotion} />
              </div>
            </div>
          </div>

          <footer className="max-w-6xl w-full mx-auto shrink-0 pt-gutter-md border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-label text-label-sm text-dark-on-surface-variant">
              &copy; 2026 Aung Thet Paing
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full font-label text-label-sm text-dark-on-surface-variant hover:text-ice transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>Back to top</span>
              <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                arrow_upward
              </span>
            </button>
          </footer>
        </section>
      </main>

      <ProjectLightboxModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}
