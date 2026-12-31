"use client";

// Shown on draft-mode pages opened outside the studio (for example from the
// Presentation tool's "open in new tab" button), so nobody mistakes the drafts
// they see for the published site. Hidden inside the studio's preview frame.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function DraftModeBanner() {
  const pathname = usePathname();
  const [inFrame, setInFrame] = useState(true);

  useEffect(() => {
    // window is only readable after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInFrame(window.self !== window.top);
  }, []);

  if (inFrame) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border bg-background/95 px-4 py-2 text-sm shadow-lg">
      <span>Previewing drafts</span>
      {/* A plain <a>, so the exit route isn't prefetched (that would end the preview). */}
      <a
        href={`/api/draft-mode/disable?redirect=${encodeURIComponent(pathname)}`}
        className="font-semibold text-primary underline-offset-4 hover:underline"
      >
        Exit preview
      </a>
    </div>
  );
}
