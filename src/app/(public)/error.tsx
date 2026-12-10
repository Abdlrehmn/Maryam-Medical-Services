"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { StateActionLink, StateScreen } from "@/components/state/state-screen";

export default function PublicError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StateScreen
      actions={
        <>
          <button className="state-btn state-btn--primary" onClick={() => reset()} type="button"><RotateCw aria-hidden="true" size={17} />Try again</button>
          <StateActionLink href="/" variant="ghost">Back to home</StateActionLink>
        </>
      }
      description="An unexpected problem stopped this page from loading. It's not you. Try again in a moment, or contact MMS if it keeps happening."
      eyebrow="Something went wrong"
      reference={error.digest}
      title={<>We hit a <em>snag.</em></>}
      variant="error"
    />
  );
}
