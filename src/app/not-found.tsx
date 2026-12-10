import type { Metadata } from "next";
import { StateActionLink, StateScreen } from "@/components/state/state-screen";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function RootNotFound() {
  return (
    <StateScreen
      actions={<><StateActionLink href="/">Back to home</StateActionLink><StateActionLink href="/request-quote" variant="ghost">Request a quote</StateActionLink></>}
      description="The address you entered doesn't match any page on our site. Check the link, or head back and pick up where you left off."
      eyebrow="Error 404"
      standalone
      title={<>We couldn&apos;t find <em>that page.</em></>}
      variant="not-found"
    />
  );
}
