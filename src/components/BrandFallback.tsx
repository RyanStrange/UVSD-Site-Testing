import Image from "next/image";
import logoOutline from "../../public/brand/uvsd-logo-outline.png";

// The stand-in for a photo nobody has uploaded yet: the UVSD logo outline on a navy
// gradient, so a card without a photo still looks deliberate and lines up with the
// cards beside it. It's decorative, so screen readers skip it. It fills its parent,
// which sets the size (for example an aspect-ratio box).
export function BrandFallback({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#003a7a_0%,#001a3d_55%,#000814_100%)] ${className}`}
    >
      <Image src={logoOutline} alt="" className="h-auto w-1/2 max-w-64 opacity-25" sizes="256px" />
    </div>
  );
}
