import clsx from 'clsx';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { profile } from '../data';

const LINKS = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
] as const;

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  return (
    <>
      {/* Reading progress */}
      <motion.div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-lime" style={{ scaleX: scrollYProgress }} />

      <header className={clsx('fixed inset-x-0 top-0 z-40 transition-all duration-300', scrolled ? 'border-b border-line/70 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent')}>
        <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
          <a href="#top" className="flex items-center gap-2.5 font-semibold" aria-label="Back to top">
            <span className="grid size-8 place-items-center rounded-lg bg-lime font-mono text-xs font-bold text-ink">HM</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="rounded-full px-3.5 py-2 text-sm text-fg-2 transition-colors hover:bg-ink-3 hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.cv} download className="hidden items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-sm font-medium transition-colors hover:border-lime hover:text-lime sm:inline-flex">
              <Download size={15} /> CV
            </a>
            <button className="grid size-10 place-items-center rounded-full hover:bg-ink-3 md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line bg-ink/95 backdrop-blur-xl md:hidden">
              <ul className="container-x flex flex-col py-3">
                {LINKS.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} onClick={() => setOpen(false)} className="block py-3 text-lg text-fg-2 hover:text-fg">
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={profile.cv} download className="mt-2 inline-flex items-center gap-2 py-3 text-lg text-lime">
                    <Download size={18} /> Download CV
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
