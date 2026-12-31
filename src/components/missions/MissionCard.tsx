import Link from "next/link";
import type { Mission, PastProject } from "@/types/content";
import { MissionImage } from "./MissionImage";

type MissionCardProps = {
  item: Mission | PastProject;
  href?: string;
};

// A mission card uses the first photo the mission has: hero, overview, then the
// first gallery photo. Past projects use their own photo. Without one, the
// branded stand-in shows.
function cardImage(item: Mission | PastProject): { src?: string; alt: string } {
  if (!("overview" in item)) return { src: item.image?.src, alt: item.image?.alt || item.title };

  const fallbackAlt = `${item.title} mission`;
  if (item.heroImage) return { src: item.heroImage, alt: item.overview.image?.alt || fallbackAlt };
  if (item.overview.image?.src) return { src: item.overview.image.src, alt: item.overview.image.alt || fallbackAlt };
  const photo = item.gallery.find((image) => image.src);
  return { src: photo?.src, alt: photo?.alt || fallbackAlt };
}

export function MissionCard({ item, href }: MissionCardProps) {
  const image = cardImage(item);
  const content = (
    <>
      <div className="aspect-[16/10] overflow-hidden">
        <MissionImage
          src={image.src}
          alt={image.alt}
          className="transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {"status" in item && item.status && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            {item.status}
          </p>
        )}
        <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {"subtitle" in item ? item.subtitle : item.description}
        </p>
        {href && (
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
            Explore <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </>
  );

  const classes =
    "group block overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-950 rounded-xl";

  return href ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <article className={classes}>{content}</article>
  );
}
