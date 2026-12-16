import Image, { type StaticImageData } from "next/image";

/** A line of italic titles that scrolls forever. The list is rendered twice for a seamless loop. */
export function TitleMarquee({ items, size = "text-[clamp(38px,4.5vw,64px)]" }: { items: string[]; size?: string }) {
  return (
    <div className="overflow-hidden border-y border-line py-4" aria-label="Projects" role="region">
      <ul className={`track font-serif ${size} gap-12 whitespace-nowrap italic leading-none`}>
        {[...items, ...items].map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="inline-flex items-center gap-12">
            {t}
            <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full bg-burn" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** An orange band of images scrolling the other way. */
export function StillStrip({ images, height = 260, label = "Stills" }: { images: (StaticImageData | string)[]; height?: number; label?: string }) {
  return (
    <div aria-label={label} role="region" data-cursor="View" className="overflow-hidden bg-burn py-6">
      <div className="track track-rev gap-3">
        {[...images, ...images].map((src, i) => (
          <div key={i} className="relative shrink-0" style={{ height, width: Math.round(height * 1.33) }}>
            <Image src={src} alt="" fill sizes={`${Math.round(height * 1.33)}px`} className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Client names scrolling on orange, in big serif type. */
export function ClientMarquee({ names }: { names: string[] }) {
  return (
    <div className="overflow-hidden bg-burn py-5 text-black">
      <ul className="track gap-14 whitespace-nowrap font-serif text-[clamp(44px,5vw,72px)] font-black leading-none">
        {[...names, ...names].map((n, i) => (
          <li key={i} aria-hidden={i >= names.length} className="inline-flex items-center gap-14">
            {n}
            <span aria-hidden="true" className="font-medium italic">/</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
