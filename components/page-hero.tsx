import type { ReactNode } from 'react';

export function PageHero({
  eyebrow,
  title,
  description,
  action,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action?: ReactNode;
  image?: { src: string; alt: string; wide?: boolean };
}) {
  return (
    <section className="relative overflow-hidden bg-[#10243e] px-5 py-14 text-white sm:py-20">
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div
        className={`relative mx-auto grid max-w-[1240px] items-center gap-10 ${image?.wide ? 'lg:grid-cols-[1fr_minmax(0,600px)]' : 'lg:grid-cols-[1fr_minmax(0,460px)]'}`}
      >
        <div>
          <p className="text-xs font-black tracking-[.16em] text-[#78a0ff]">
            {eyebrow}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] leading-[1.08]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            {description}
          </p>
          {action ? <div className="mt-8">{action}</div> : null}
        </div>
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            className={`${image.wide ? 'aspect-[16/9] max-w-[600px]' : 'aspect-square max-w-[460px]'} w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/15 lg:justify-self-end`}
          />
        ) : null}
      </div>
    </section>
  );
}
