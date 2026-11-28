import { Award, Check, Copy, GraduationCap, Mail, ShieldCheck, Code2, MessagesSquare } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { achievements, education, experience, marquee, profile, skills, values } from '../data';
import { GitHubIcon, LinkedInIcon, Reveal, SectionHeading, Tag, UpworkIcon } from './ui';

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-2 py-5" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
      <div className="animate-marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm tracking-wide text-fg-3 uppercase">
            {t}
            <span className="size-1.5 rounded-full bg-lime/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

const VALUE_ICONS = [ShieldCheck, Code2, MessagesSquare];

export function About() {
  return (
    <section id="about" className="container-x py-28">
      <SectionHeading eyebrow="About" title="Software that keeps working" accent="after launch day.">
        {profile.summary}
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-3">
        {values.map((v, i) => {
          const Icon = VALUE_ICONS[i];
          return (
            <Reveal key={v.title} delay={i * 0.1}>
              <article className="group h-full rounded-2xl border border-line bg-ink-2 p-7 transition-colors hover:border-line-2">
                <span className="grid size-11 place-items-center rounded-xl bg-lime/10 text-lime transition-transform group-hover:-rotate-6">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-2">{v.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  // The timeline line draws itself as you scroll through the section.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="border-t border-line bg-ink-2/40 py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Where I’ve been" accent="building." />
        <ol ref={ref} className="relative ml-2 space-y-14 border-l border-line pl-8 sm:ml-4 sm:pl-12">
          <motion.span className="absolute top-0 -left-px w-px bg-gradient-to-b from-lime to-lime/0" style={{ height }} />
          {experience.map((job, i) => (
            <li key={job.company} className="relative">
              <span className="absolute top-1.5 -left-[2.4rem] size-3.5 rounded-full border-2 border-lime bg-ink sm:-left-[3.4rem]" />
              <Reveal delay={i * 0.05}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-2xl font-semibold">
                    {job.role} <span className="text-fg-3">·</span> <span className="font-serif font-normal italic text-lime">{job.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-fg-3">{job.period}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-fg-2">
                      <Check size={18} className="mt-1 shrink-0 text-lime/70" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="container-x py-28">
      <SectionHeading eyebrow="Skills" title="The toolbox" accent="I reach for." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06} className={i === 0 ? 'lg:row-span-2' : undefined}>
            <div className="h-full rounded-2xl border border-line bg-ink-2 p-7">
              <h3 className="font-mono text-sm tracking-wider text-fg-3 uppercase">{g.group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s, j) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + j * 0.035 }}
                    className="rounded-lg border border-line-2 bg-ink-3 px-3 py-1.5 text-sm transition-colors hover:border-lime hover:text-lime"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="flex h-full gap-5 rounded-2xl border border-line bg-ink-2 p-7">
            <GraduationCap className="shrink-0 text-lime" size={26} />
            <div>
              <h3 className="font-semibold">{education.degree}</h3>
              <p className="mt-1 text-fg-2">
                {education.school} · {education.period}
              </p>
              <p className="mt-1 font-mono text-sm text-fg-3">{education.note}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="flex h-full gap-5 rounded-2xl border border-line bg-ink-2 p-7">
            <Award className="shrink-0 text-lime" size={26} />
            <ul className="space-y-3">
              {achievements.map((a) => (
                <li key={a.title}>
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="font-mono text-sm text-fg-3">{a.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socials = [
    { label: 'GitHub', href: profile.links.github, Icon: GitHubIcon, note: 'github.com/haythambr' },
    { label: 'LinkedIn', href: profile.links.linkedin, Icon: LinkedInIcon, note: 'in/haytham-borini' },
    { label: 'Upwork', href: profile.links.upwork, Icon: UpworkIcon, note: 'Hire me on Upwork' },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[56rem] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl" />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl">
            Let’s build something <span className="font-serif font-normal text-lime italic">reliable.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fg-2">Tell me what you’re building. I usually reply within a day, with questions and a clear plan.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5">
            <Mail size={18} /> {profile.email}
          </a>
          <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3.5 font-medium transition-colors hover:border-fg-2" aria-live="polite">
            {copied ? <Check size={17} className="text-lime" /> : <Copy size={17} />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
          {socials.map(({ label, href, Icon, note }, i) => (
            <Reveal key={label} delay={0.15 + i * 0.07}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-2 p-5 text-left transition-all hover:-translate-y-1 hover:border-lime/50">
                <span className="grid size-11 place-items-center rounded-xl bg-ink-3 text-fg-2 transition-colors group-hover:text-lime">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-sm text-fg-3">{note}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 text-sm text-fg-3">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="font-mono">Built with React, TypeScript, Tailwind &amp; Motion</span>
      </div>
    </footer>
  );
}
