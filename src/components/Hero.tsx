import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState, type PointerEvent } from 'react';
import { profile, stats } from '../data';
import { CountUp } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % profile.never.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-grid align-bottom">
      {/* Keeps the line from jumping: sized to the longest word. */}
      <span className="invisible col-start-1 row-start-1">{profile.never.reduce((a, b) => (a.length > b.length ? a : b))}</span>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={profile.never[i]}
          className="col-start-1 row-start-1 font-serif text-lime italic"
          initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease }}
        >
          {profile.never[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const ORBIT = ['Laravel', 'React', 'NestJS', 'PostgreSQL', 'TypeScript', 'Docker'];

function Portrait() {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[22rem]" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.25, ease }}>
      {/* Glow */}
      <div className="absolute inset-[8%] rounded-full bg-lime/25 blur-3xl" />
      {/* Slowly turning dashed ring */}
      <motion.div className="absolute inset-0 rounded-full border border-dashed border-line-2" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} />
      <div className="absolute inset-[9%] overflow-hidden rounded-full border border-line-2 bg-ink-3">
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="size-full object-cover grayscale-[15%]" width={800} height={800} />
      </div>
      {/* Tech chips orbiting the photo */}
      {ORBIT.map((tech, i) => {
        const angle = (i / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 50;
        const y = 50 + Math.sin(angle) * 50;
        return (
          <motion.span
            key={tech}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-2 bg-ink-2/90 px-3 py-1 font-mono text-[11px] whitespace-nowrap text-fg-2 shadow-lg backdrop-blur"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
            transition={{ opacity: { delay: 0.6 + i * 0.08 }, scale: { delay: 0.6 + i * 0.08 }, y: { duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut' } }}
          >
            {tech}
          </motion.span>
        );
      })}
    </motion.div>
  );
}

export function Hero() {
  // A soft light that follows the pointer across the hero.
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const x = useSpring(mx, { stiffness: 120, damping: 20 });
  const y = useSpring(my, { stiffness: 120, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(200,241,105,0.09), transparent 70%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const item = (delay: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

  return (
    <section id="top" onPointerMove={onMove} className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-violet/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
        <div>
          <motion.div {...item(0)} className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-sm text-lime">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              Available for freelance work
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-fg-3">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>

          <motion.p {...item(0.08)} className="font-mono text-sm text-fg-3">
            Hi, I’m {profile.name}, {profile.role.toLowerCase()}.
          </motion.p>
          <motion.h1 {...item(0.16)} className="mt-4 text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-[4.2rem]">
            I build web apps that never <RotatingWord />
          </motion.h1>
          <motion.p {...item(0.28)} className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">
            Laravel, React and Node.js / NestJS, from the database to the last pixel. I design for the cases that break in production and prove it with tests.
          </motion.p>

          <motion.div {...item(0.38)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5">
              See my work <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 font-medium transition-colors hover:border-fg-2">
              <Download size={17} /> Download CV
            </a>
          </motion.div>

          <motion.dl {...item(0.5)} className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-semibold tabular-nums sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-xs leading-snug text-fg-3 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <Portrait />
      </div>

      <motion.a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-fg-3 hover:text-fg lg:block" aria-label="Scroll to about" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
