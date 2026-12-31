import Image from "next/image";
import ImagePlaceholder from "./ImagePlaceholder";

// A 4:3 card photo from the studio, or the placeholder until one is uploaded.
export default function CardImage({
  src,
  alt = "",
  placeholderLabel,
  sizes,
  className = "",
}: {
  src?: string;
  alt?: string;
  placeholderLabel: string;
  sizes: string;
  className?: string;
}) {
  if (!src) {
    return <ImagePlaceholder label={placeholderLabel} className={`aspect-[4/3] min-h-0 ${className}`} />;
  }

  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-slate-900 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
