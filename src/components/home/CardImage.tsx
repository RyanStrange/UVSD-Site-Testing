import Image from "next/image";
import { BrandFallback } from "@/components/BrandFallback";

// A 4:3 card photo from the studio, or the branded stand-in until one is uploaded.
export default function CardImage({
  src,
  alt = "",
  sizes,
  className = "",
}: {
  src?: string;
  alt?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-slate-900 ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <BrandFallback />
      )}
    </div>
  );
}
