'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import BloomingRoseBranch from '@/components/BloomingRoseBranch';

export default function FlowerHero({ mousePos, photoUrl }) {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, -60]);

  const photoParallaxX = mousePos.x * 9;
  const photoParallaxY = mousePos.y * 9;
  const textParallaxX = mousePos.x * 4;

  return (
    <motion.section
      style={{ opacity: heroOpacity, y: heroY }}
      className="relative w-full h-screen snap-start snap-always overflow-hidden flex items-center justify-center bg-[#0a0a0c] bg-grain"
    >
      {/* LATAR HITAM PEKAT + CAHAYA SINEMATIK SESUAI TEMA ROSE */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 48% 44% at 44% 42%, rgba(209,148,162,0.18) 0%, rgba(20,10,17,0.45) 48%, rgba(6,6,8,0) 78%), linear-gradient(180deg, #06060a 0%, #0a0a0c 52%, #050507 100%)',
        }}
      />

      <BloomingRoseBranch />

      {/* Partikel debu halus */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.2, 0.1, 0],
              scale: [0, 1, 1.6, 0],
              y: [0, -110, -220, -320],
              x: [0, (i % 2 === 0 ? 1 : -1) * 34, (i % 2 === 0 ? 1 : -1) * 66, (i % 2 === 0 ? 1 : -1) * 96],
            }}
            transition={{ duration: 5 + i * 0.5, repeat: Infinity, ease: 'easeOut', delay: i * 0.6 }}
            className="absolute"
            style={{
              left: `${12 + i * 12}%`,
              top: `${62 + i * 4}%`,
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fff0f4 0%, #f5c4d1 50%, transparent 70%)',
            }}
          />
        ))}
      </div>

      {/* 2. FOTO DI TENGAH (background sudah transparan) */}
      <motion.div
        animate={{ x: photoParallaxX, y: photoParallaxY }}
        transition={{ type: 'spring', stiffness: 80, damping: 16 }}
        className="relative z-10 flex items-end justify-center w-[270px] sm:w-[340px] md:w-[430px] h-[450px] sm:h-[560px] md:h-[680px]"
      >
        <div
          className="absolute inset-x-2 bottom-6 top-16 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle at 50% 55%, rgba(244,180,205,0.3), transparent 68%)' }}
        />
        <img
          src={photoUrl}
          alt="Fitri Aulia Insani"
          className="relative w-full h-full object-contain object-bottom drop-shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
        />
      </motion.div>

      {/* 3. TYPOGRAPHY EDITORIAL — KIRI & KANAN */}
      <motion.div
        animate={{ x: textParallaxX }}
        className="absolute inset-0 z-20 pointer-events-none flex items-center justify-between px-6 md:px-14"
      >
        {/* KIRI */}
        <div className="text-left -translate-y-12 md:-translate-y-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-stone-50 uppercase leading-[0.85]">
            FITRI
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl md:text-5xl text-stone-100 leading-none mt-1">
            Aulia
          </p>
        </div>

        {/* KANAN */}
        <div className="text-right translate-y-10 md:translate-y-16">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-stone-50 uppercase leading-[0.85]">
            INSANI
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl md:text-5xl text-stone-100 leading-none mt-1">
            Informatics
          </p>
        </div>
      </motion.div>

      {/* TAGLINE + INDIKATOR SWIPE */}
      <div className="absolute bottom-8 z-20 flex flex-col items-center gap-3 pointer-events-none">
        <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-stone-500 font-light text-center px-6">
          Turning ideas into real solutions
        </p>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">Swipe Up</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-4 h-7 border border-stone-600 rounded-full flex justify-center pt-1"
          >
            <div className="w-1 h-1.5 bg-[#f2c9d2] rounded-full" />
          </motion.div>
        </div>
      </div>

      {/* VIGNETTE + GRAIN */}
      <div
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 46% 44%, transparent 36%, rgba(4,4,5,0.5) 76%, rgba(2,2,3,0.9) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-30 pointer-events-none opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </motion.section>
  );
}
