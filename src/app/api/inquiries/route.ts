import "server-only";

import { hashClientIp, getTrustedClientIp, isAllowedInquiryOrigin, verifyTurnstile } from "@/lib/inquiries/security";
import { MissingSupabaseConfigurationError } from "@/lib/supabase/admin";
import { consumeInquiryRateLimit, insertInquiry, notifyInquiry } from "@/features/inquiries/persistence";
import { processInquirySubmission } from "@/features/inquiries/submission";
import { getMissingInquiryConfiguration } from "@/features/inquiries/configuration";

const MAX_BODY_BYTES = 20 * 1024;

async function readLimitedBody(request: Request): Promise<string | null> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const combined = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(combined);
}

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  if (getMissingInquiryConfiguration(process.env).length > 0) {
    return json({ ok: false, error: "Submissions are temporarily unavailable. Please try again shortly." }, 503);
  }
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return json({ ok: false, error: "A JSON request is required." }, 415);
  if (!isAllowedInquiryOrigin(request)) return json({ ok: false, error: "This request could not be accepted." }, 403);

  const rawBody = await readLimitedBody(request);
  if (rawBody === null) return json({ ok: false, error: "The request is too large." }, 413);

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "Check the request and try again." }, 400);
  }

  const ip = getTrustedClientIp(request.headers);
  if (!ip) return json({ ok: false, error: "Submissions are temporarily unavailable. Please try again shortly." }, 503);

  let ipHash: string;
  try {
    ipHash = hashClientIp(ip);
  } catch {
    return json({ ok: false, error: "Submissions are temporarily unavailable. Please try again shortly." }, 503);
  }

  try {
    const result = await processInquirySubmission(payload, {
      ipHash,
      verifyTurnstile: (token) => verifyTurnstile(token, ip),
      consumeRateLimit: consumeInquiryRateLimit,
      createInquiry: insertInquiry,
      notify: notifyInquiry,
    });
    return json(result.body, result.status);
  } catch (cause) {
    if (cause instanceof MissingSupabaseConfigurationError) {
      return json({ ok: false, error: "Submissions are temporarily unavailable. Please try again shortly." }, 503);
    }
    return json({ ok: false, error: "We couldn’t send your request right now. Please try again." }, 503);
  }
}
