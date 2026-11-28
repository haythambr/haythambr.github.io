import clsx from 'clsx';
import { ArrowUpRight, Zap } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useState, type PointerEvent } from 'react';
import { projects, type Project } from '../data';
import { GitHubIcon, Reveal, SectionHeading, Tag } from './ui';

/** Screenshot stack that cross-fades through the project's images, with dots to pick one. */
function Gallery({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % project.images.length), 3800);
    return () => clearInterval(id);
  }, [paused, project.images.length]);

  // A gentle 3D tilt towards the pointer.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 150, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => {
          setPaused(false);
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX, rotateY }}
        className="relative overflow-hidden rounded-2xl border border-line-2 bg-ink-3 shadow-2xl shadow-black/40"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 border-b border-line bg-ink-2 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-[11px] text-fg-3">{project.images[i].alt}</span>
        </div>
        <div className="relative aspect-[16/10]">
          <AnimatePresence initial={false}>
            <motion.img
              key={project.images[i].src}
              src={project.images[i].src}
              alt={project.images[i].alt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-top"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </div>
      </motion.div>
      <div className="mt-4 flex justify-center gap-2">
        {project.images.map((img, n) => (
          <button key={img.src} onClick={() => setI(n)} aria-label={`Show screenshot ${n + 1}: ${img.alt}`} className="grid h-6 place-items-center">
            <span className={clsx('block h-1.5 rounded-full transition-all duration-500', n === i ? 'w-8 bg-lime' : 'w-1.5 bg-line-2 hover:bg-fg-3')} />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
      <Reveal className={clsx(flip && 'lg:order-2')} y={40}>
        <Gallery project={project} />
      </Reveal>

      <Reveal delay={0.1} className={clsx(flip && 'lg:order-1')}>
        <p className="font-mono text-sm text-fg-3">
          <span style={{ color: project.accent }}>0{index + 1}</span> / 0{projects.length}
        </p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h3>
        <p className="mt-2 font-serif text-xl text-fg-2 italic">{project.tagline}</p>
        <p className="mt-5 leading-relaxed text-fg-2">{project.description}</p>

        <div className="mt-6 rounded-xl border border-line bg-ink-2 p-5">
          <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-lime uppercase">
            <Zap size={14} /> The hard part
          </p>
          <p className="mt-2 leading-relaxed text-fg-2">{project.hardPart}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>

        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-line-2 px-5 py-2.5 font-medium transition-colors hover:border-lime hover:text-lime">
          <GitHubIcon size={17} /> Code &amp; screenshots on GitHub
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Selected work" title="Three products," accent="built end to end.">
          Personal projects built from scratch, each with real screens, automated tests and a README that explains how it works.
        </SectionHeading>
        <div className="space-y-28">
          {projects.map((p, i) => (
            <ProjectRow key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
