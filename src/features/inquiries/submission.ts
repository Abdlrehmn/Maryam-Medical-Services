import { contactInquirySchema, inquirySchemaFor, type InquiryInput } from "./schema";

export type SubmissionResult = {
  status: number;
  body: Record<string, unknown>;
};

export type SubmissionDependencies = {
  now?: number;
  ipHash: string;
  verifyTurnstile: (token: string) => Promise<"valid" | "invalid" | "unavailable">;
  consumeRateLimit: (ipHash: string) => Promise<boolean>;
  createInquiry: (inquiry: InquiryInput) => Promise<{ id: string; created: boolean }>;
  notify: (id: string, inquiry: InquiryInput) => Promise<void>;
};

function error(status: number, message: string, errors?: Record<string, string>): SubmissionResult {
  return { status, body: { ok: false, error: message, ...(errors ? { errors } : {}) } };
}

export async function processInquirySubmission(
  payload: unknown,
  dependencies: SubmissionDependencies,
): Promise<SubmissionResult> {
  const kind = typeof payload === "object" && payload !== null && "kind" in payload
    ? (payload as { kind: unknown }).kind
    : undefined;
  const schema = inquirySchemaFor(kind);
  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "request");
      errors[field] ??= issue.message;
    }
    return error(400, "Check the highlighted fields and try again.", errors);
  }

  const inquiry = parsed.data as InquiryInput;
  const now = dependencies.now ?? Date.now();
  if (inquiry.website.trim() || now - inquiry.startedAt < 3000) {
    return { status: 200, body: { ok: true } };
  }
  if (inquiry.startedAt > now + 1000) return error(400, "Please refresh the page and try again.");

  let turnstile: "valid" | "invalid" | "unavailable";
  try {
    turnstile = await dependencies.verifyTurnstile(inquiry.turnstileToken);
  } catch {
    turnstile = "unavailable";
  }
  if (turnstile === "invalid") return error(400, "Unable to verify this submission. Please try again.");
  if (turnstile !== "valid") return error(503, "Submissions are temporarily unavailable. Please try again shortly.");

  let allowed: boolean;
  try {
    allowed = await dependencies.consumeRateLimit(dependencies.ipHash);
  } catch {
    return error(503, "Submissions are temporarily unavailable. Please try again shortly.");
  }
  if (!allowed) return error(429, "Too many requests. Please try again later.");

  let persisted: { id: string; created: boolean };
  try {
    persisted = await dependencies.createInquiry(inquiry);
  } catch {
    return error(503, "We couldn’t send your request right now. Please try again.");
  }

  if (persisted.created) {
    try {
      await dependencies.notify(persisted.id, inquiry);
    } catch {
      // Notification failures are recorded by the notifier and never undo persistence.
    }
  }

  return { status: 200, body: { ok: true, id: persisted.id } };
}

export function validationSchemaFor(kind: unknown) {
  return kind === "quote" ? inquirySchemaFor(kind) : contactInquirySchema;
}
