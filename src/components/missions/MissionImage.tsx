import { BrandFallback } from "@/components/BrandFallback";

interface MissionImageProps {
  src?: string;
  alt: string;
  className?: string;
}

// A mission or past project photo, or the branded stand-in when there isn't one.
export function MissionImage({ src, alt, className = "" }: MissionImageProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- see CLAUDE.md (MissionImage uses a plain <img>)
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return <BrandFallback className={`min-h-48 ${className}`} />;
}
