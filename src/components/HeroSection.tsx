import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

const BASE_URL = import.meta.env.BASE_URL;

const HERO_MEDIA = {
  desktop: {
    video: `${BASE_URL}assets/aistudio/Nutritionist_consultation_video___9be97d72_1080p_2888c156.mp4`,
    poster: `${BASE_URL}images/hero-poster-desktop.jpg`,
  },
  mobile: {
    video: `${BASE_URL}assets/aistudio/Nutricionista_atendendo_cliente___03368f91_1080p_0342303a.mp4`,
    poster: `${BASE_URL}images/hero-poster-mobile.jpg`,
  },
} as const;

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [posterReady, setPosterReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Detect viewport breakpoint so only the matching video/poster asset is requested
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobileViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);
    return () => motionQuery.removeEventListener('change', updateMotion);
  }, []);

  // Reset media readiness flags whenever device source switches
  useEffect(() => {
    setPosterReady(false);
    setPosterFailed(false);
    setVideoReady(false);
    setVideoFailed(false);
  }, [isMobileViewport]);

  // Attempt inline autoplay when video source is mounted and motion is allowed
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || prefersReducedMotion || videoFailed) return;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy: static cover image remains visible cleanly
      });
    }
  }, [isMobileViewport, prefersReducedMotion, videoFailed]);

  const activeMedia = isMobileViewport ? HERO_MEDIA.mobile : HERO_MEDIA.desktop;

  return (
    <section
      id="abertura"
      className="hero-viewport relative flex w-full flex-col justify-end bg-[#142D22] text-[#F9F7F2] md:justify-center"
    >
      {/* Background media layer (absolute inset-0, full bleed, never stretches video) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#142D22]"
      >
        {/* Elegant fallback surface when video/poster files are not yet present */}
        <div
          className="absolute inset-0"
          style={{
            background: isMobileViewport
              ? 'radial-gradient(ellipse 90% 60% at 50% 24%, rgba(56, 98, 76, 0.55) 0%, rgba(24, 53, 40, 0.92) 58%, #10251C 100%)'
              : 'radial-gradient(ellipse 68% 85% at 76% 44%, rgba(62, 106, 82, 0.52) 0%, rgba(24, 53, 40, 0.88) 55%, #10251C 100%)',
          }}
        />

        {/* Static cover image (always shown during loading, autoplay block, or reduced motion) */}
        {!posterFailed && (
          <img
            key={activeMedia.poster}
            src={activeMedia.poster}
            alt=""
            loading="eager"
            decoding="async"
            onLoad={() => setPosterReady(true)}
            onError={() => {
              setPosterReady(false);
              setPosterFailed(true);
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isMobileViewport ? 'object-[50%_14%]' : 'object-[62%_24%]'
            } ${posterReady ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Single device-matched background video (omitted when user prefers reduced motion) */}
        {!prefersReducedMotion && !videoFailed && (
          <video
            ref={videoRef}
            key={activeMedia.video}
            src={activeMedia.video}
            poster={!posterFailed ? activeMedia.poster : undefined}
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              setVideoReady(false);
              setVideoFailed(true);
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              isMobileViewport ? 'object-[50%_14%]' : 'object-[62%_24%]'
            } ${videoReady ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Top subtle scrim to keep transparent header legible */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0C1D15]/60 via-[#0C1D15]/20 to-transparent" />

        {/* Desktop directional scrim: deep green on left text zone, progressive transparency to preserve natural light on right */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16, 39, 29, 0.94) 0%, rgba(16, 39, 29, 0.84) 34%, rgba(24, 53, 40, 0.38) 50%, rgba(24, 53, 40, 0.05) 66%, rgba(24, 53, 40, 0) 82%)',
          }}
        />

        {/* Mobile bottom-up scrim: preserves upper face/consultation zone, ensures crisp readability below */}
        <div
          className="md:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(16, 39, 29, 0.97) 0%, rgba(16, 39, 29, 0.91) 36%, rgba(24, 53, 40, 0.52) 52%, rgba(24, 53, 40, 0) 70%)',
          }}
        />

        {/* Subtle full-width bottom edge blend to anchor Hero seamlessly into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#142D22] via-[#142D22]/45 to-transparent" />
      </div>

      {/* Foreground content container with reserved top space for transparent fixed header */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-end px-5 pt-24 pb-8 sm:px-8 sm:pt-28 sm:pb-12 md:justify-center md:py-28">
        {/* Mobile upper safe spacer so text never overlaps face/consultation area */}
        <div className="hero-mobile-spacer md:hidden" aria-hidden="true" />

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          {/* Left editorial text block (~520px max width on desktop, bottom region on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[520px]"
          >
            <p className="text-xs font-medium tracking-[0.02em] text-[#E6DDD0] sm:text-sm">
              Julia Oliveira • Nutricionista Clínica e Esportiva
            </p>

            <h1 className="mt-3.5 font-display text-[clamp(2.05rem,7.2vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#F9F7F2] sm:mt-5">
              Seu objetivo é minha prioridade.
            </h1>

            <p className="mt-4 text-sm leading-[1.65] text-[#EFEAE0] sm:mt-5 sm:text-lg sm:leading-[1.7]">
              Atendimento em Paulista, Olinda, Recife e on-line.
            </p>

            <div className="mt-6 sm:mt-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  {...getWhatsAppAnchorProps(
                    'Olá, Julia! Vi a apresentação no seu site e gostaria de agendar minha consulta.'
                  )}
                  className="inline-flex min-h-[46px] max-w-full items-center justify-center gap-2 rounded-xl bg-[#EFEAE0] px-6 py-3 text-center text-sm font-semibold text-[#183528] sm:px-7 sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#F9F7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F7F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142D22]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Agendar minha consulta</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#apresentacao"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F9F7F2] underline decoration-[#D8CEBE]/60 underline-offset-4 transition-colors duration-150 hover:decoration-[#F9F7F2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F7F2] rounded-sm"
                >
                  Conheça meu atendimento
                </a>
              </div>

              <p className="mt-3.5 inline-flex items-center gap-2 text-xs font-medium text-[#DFD6C7]">
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{CONTACT_CONFIG.whatsappNotice}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
