import { getMissions } from "@/sanity/lib/missions";

export default async function SanityTestPage() {
  const missions = await getMissions();

  return (
    <main className="p-8">
      <pre className="whitespace-pre-wrap">
        {JSON.stringify(missions, null, 2)}
      </pre>
    </main>
  );
}
