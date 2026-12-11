import assert from "node:assert/strict";
import test from "node:test";
import { getMissingInquiryConfiguration, hasInquiryNotificationConfiguration } from "../src/features/inquiries/configuration.js";
import { processInquirySubmission, type SubmissionDependencies } from "../src/features/inquiries/submission.js";

const now = 1_800_000_000_000;

function contact(overrides: Record<string, unknown> = {}) {
  return {
    kind: "contact",
    name: "  Sam Visitor  ",
    organization: "",
    email: "sam@example.com",
    phone: "",
    topic: "Products and specifications",
    product: "Monitor",
    quantity: "",
    requirements: "",
    message: "Please share product details.",
    website: "",
    startedAt: now - 5000,
    submissionKey: "0fcb6473-94f1-4806-9905-2ae3e657c042",
    turnstileToken: "valid-token",
    sourcePath: "/contact",
    ...overrides,
  };
}

function quote(overrides: Record<string, unknown> = {}) {
  return {
    ...contact(),
    kind: "quote",
    organization: "Clinic",
    phone: "+1 555 555 0110",
    topic: "",
    product: "Patient monitor",
    quantity: "3",
    sourcePath: "/products/patient-monitor",
    ...overrides,
  };
}

function dependencies(overrides: Partial<SubmissionDependencies> = {}): SubmissionDependencies {
  return {
    now,
    ipHash: "a".repeat(64),
    verifyTurnstile: async () => "valid",
    consumeRateLimit: async () => true,
    createInquiry: async () => ({ id: "inquiry-id", created: true }),
    notify: async () => undefined,
    ...overrides,
  };
}

test("accepts a valid contact inquiry", async () => {
  const result = await processInquirySubmission(contact(), dependencies());
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(result.body.id, "inquiry-id");
});

test("accepts a valid quote inquiry", async () => {
  const result = await processInquirySubmission(quote(), dependencies());
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
});

test("returns field errors for invalid email and short message", async () => {
  const result = await processInquirySubmission(contact({ email: "invalid", message: "short" }), dependencies());
  assert.equal(result.status, 400);
  assert.equal((result.body.errors as Record<string, string>).email, "Enter a valid email address.");
  assert.ok((result.body.errors as Record<string, string>).message);
});

test("does not notify or create another row for a duplicate submission key", async () => {
  let notifications = 0;
  const result = await processInquirySubmission(contact(), dependencies({
    createInquiry: async () => ({ id: "existing-id", created: false }),
    notify: async () => { notifications += 1; },
  }));
  assert.equal(result.status, 200);
  assert.equal(result.body.id, "existing-id");
  assert.equal(notifications, 0);
});

test("silently accepts honeypot submissions without processing them", async () => {
  let processed = false;
  const result = await processInquirySubmission(contact({ website: "bot" }), dependencies({
    verifyTurnstile: async () => { processed = true; return "valid"; },
  }));
  assert.equal(result.status, 200);
  assert.equal(processed, false);
});

test("silently accepts submissions made too quickly", async () => {
  let processed = false;
  const result = await processInquirySubmission(contact({ startedAt: now - 1000 }), dependencies({
    verifyTurnstile: async () => { processed = true; return "valid"; },
  }));
  assert.equal(result.status, 200);
  assert.equal(processed, false);
});

test("rejects invalid Turnstile tokens", async () => {
  const result = await processInquirySubmission(contact(), dependencies({ verifyTurnstile: async () => "invalid" }));
  assert.equal(result.status, 400);
});

test("rejects rate-limited submissions", async () => {
  let inserted = false;
  const result = await processInquirySubmission(contact(), dependencies({
    consumeRateLimit: async () => false,
    createInquiry: async () => { inserted = true; return { id: "x", created: true }; },
  }));
  assert.equal(result.status, 429);
  assert.equal(inserted, false);
});

test("returns a generic retryable error when persistence fails", async () => {
  const result = await processInquirySubmission(contact(), dependencies({
    createInquiry: async () => { throw new Error("database details must not escape"); },
  }));
  assert.equal(result.status, 503);
  assert.equal(String(result.body.error).includes("database details"), false);
});

test("keeps a persisted inquiry successful when email notification fails", async () => {
  let persisted = false;
  const result = await processInquirySubmission(contact(), dependencies({
    createInquiry: async () => { persisted = true; return { id: "inquiry-id", created: true }; },
    notify: async () => { throw new Error("provider details must not escape"); },
  }));
  assert.equal(persisted, true);
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
});

test("reports missing server configuration without exposing values", () => {
  const missing = getMissingInquiryConfiguration({ NODE_ENV: "production" });
  assert.deepEqual(missing, ["supabase_url", "supabase_secret", "turnstile_secret", "ip_hash_salt", "allowed_app_origin"]);
  assert.equal(hasInquiryNotificationConfiguration({}), false);
});
