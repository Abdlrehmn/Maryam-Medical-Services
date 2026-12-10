import type { Metadata } from "next";
import { StateActionLink, StateScreen } from "@/components/state/state-screen";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function PublicNotFound() {
  return (
    <StateScreen
      actions={<><StateActionLink href="/">Back to home</StateActionLink><StateActionLink href="/products" variant="ghost">Browse products</StateActionLink></>}
      description="The page or product you are looking for may have moved, been renamed, or never existed. Let's get you back to the equipment and support you need."
      eyebrow="Error 404"
      title={<>We couldn&apos;t find <em>that page.</em></>}
      variant="not-found"
    />
  );
}
