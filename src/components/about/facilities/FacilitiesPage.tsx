import { getFacilities } from "@/sanity/lib/content";
import { FacilityHero } from "./FacilityHero";

export async function FacilitiesPage() {
  const facilities = await getFacilities();
  const orderedFacilities = [...facilities].sort((a, b) => a.order - b.order);

  return (
    <main className="bg-slate-950">
      {/* The page's main heading for screen readers; each facility shows its own visible heading. */}
      <h1 className="sr-only">Facilities</h1>
      {orderedFacilities.map((facility) => (
        <FacilityHero key={facility.name} facility={facility} />
      ))}
    </main>
  );
}
