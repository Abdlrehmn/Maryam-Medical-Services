import "server-only";

import { Resend } from "resend";
import type { Database } from "@/lib/supabase/database.types";
import { createAdminClient } from "@/lib/supabase/admin";
import { hasInquiryNotificationConfiguration } from "./configuration";
import { contactInquirySchema, quoteInquirySchema, type InquiryInput } from "./schema";

type InquiryInsert = Database["public"]["Tables"]["inquiries"]["Insert"];
type InquiryRow = Database["public"]["Tables"]["inquiries"]["Row"];

export function hasNotificationConfiguration() {
  return hasInquiryNotificationConfiguration(process.env);
}

export async function consumeInquiryRateLimit(ipHash: string) {
  const { data, error } = await createAdminClient().rpc("consume_inquiry_rate_limit", { p_ip_hash: ipHash });
  if (error) throw new Error("Rate limit check unavailable.");
  return data === true;
}

export async function insertInquiry(input: InquiryInput): Promise<{ id: string; created: boolean }> {
  const client = createAdminClient();
  const row: InquiryInsert = {
    kind: input.kind,
    name: input.name,
    organization: input.organization || null,
    email: input.email,
    phone: input.phone || null,
    topic: input.kind === "contact" ? input.topic : null,
    product_name: input.product || null,
    quantity: input.quantity,
    requirements: input.requirements || null,
    message: input.message,
    source_path: input.sourcePath,
    submission_key: input.submissionKey,
    notification_status: hasNotificationConfiguration() ? "pending" : "configuration_pending",
  };

  const { data, error } = await client.from("inquiries").insert(row).select("id").single();
  if (!error && data) return { id: data.id, created: true };

  if (error?.code === "23505") {
    const { data: existing, error: lookupError } = await client
      .from("inquiries")
      .select("id")
      .eq("submission_key", input.submissionKey)
      .maybeSingle();
    if (!lookupError && existing) return { id: existing.id, created: false };
  }
  throw new Error("Inquiry persistence failed.");
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]!);
}

function notificationContent(inquiry: InquiryInput, id: string) {
  const entries = [
    ["Inquiry ID", id],
    ["Type", inquiry.kind],
    ["Name", inquiry.name],
    ["Organization", inquiry.organization || "Not provided"],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone || "Not provided"],
    ["Topic", inquiry.kind === "contact" ? inquiry.topic : "Quotation request"],
    ["Product", inquiry.product || "Not provided"],
    ["Quantity", inquiry.quantity === null ? "Not provided" : String(inquiry.quantity)],
    ["Requirements", inquiry.requirements || "Not provided"],
    ["Message", inquiry.message],
    ["Source", inquiry.sourcePath],
  ] as const;
  const text = entries.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = `<h1>New ${escapeHtml(inquiry.kind)} inquiry</h1><p>Inquiry ID: ${escapeHtml(id)}</p><dl>${entries.slice(2).map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value).replace(/\n/g, "<br>")}</dd>`).join("")}</dl>`;
  return { text, html };
}

export async function notifyInquiry(
  id: string,
  inquiry: InquiryInput,
  expectedStatus: "pending" | "failed" | "configuration_pending" | "processing" = "pending",
  attempts = 0,
  staleBefore?: string,
) {
  const client = createAdminClient();
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.INQUIRY_NOTIFICATION_EMAIL;

  if (!apiKey || !from || !to) {
    await client.from("inquiries").update({ notification_status: "configuration_pending" })
      .eq("id", id)
      .eq("notification_status", expectedStatus)
      .eq("notification_attempts", attempts);
    return;
  }

  if (attempts >= 5) return;
  const now = new Date();
  const claimedAt = now.toISOString();
  let claim = client
    .from("inquiries")
    .update({
      notification_status: "processing",
      notification_attempts: attempts + 1,
      notification_claimed_at: claimedAt,
      notification_next_attempt_at: null,
      notification_error_code: null,
    })
    .eq("id", id)
    .eq("notification_status", expectedStatus)
    .eq("notification_attempts", attempts);
  if (expectedStatus === "failed") claim = claim.lte("notification_next_attempt_at", claimedAt);
  if (expectedStatus === "processing" && staleBefore) claim = claim.lte("notification_claimed_at", staleBefore);
  const { data: claimed, error: claimError } = await claim.select("id").maybeSingle();
  if (claimError || !claimed) return;

  const resend = new Resend(apiKey);
  const attempt = attempts + 1;
  const retryAt = attempt >= 5 ? null : new Date(now.getTime() + Math.min(6 * 60, 5 * 2 ** (attempt - 1)) * 60_000).toISOString();
  try {
    const content = notificationContent(inquiry, id);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: inquiry.email,
      subject: `New MMS ${inquiry.kind} inquiry: ${inquiry.name.replace(/[\r\n]/g, " ").slice(0, 120)}`,
      ...content,
    }, { idempotencyKey: `mms-inquiry-${id}` });

    if (error || !data) {
      await client.from("inquiries").update({
        notification_status: "failed",
        notification_next_attempt_at: retryAt,
        notification_claimed_at: null,
        notification_error_code: "RESEND_REJECTED",
      }).eq("id", id).eq("notification_status", "processing").eq("notification_attempts", attempt);
      return;
    }

    await client.from("inquiries").update({
      notification_status: "sent",
      notification_sent_at: new Date().toISOString(),
      notification_provider_id: data.id,
      notification_next_attempt_at: null,
      notification_claimed_at: null,
      notification_error_code: null,
    }).eq("id", id).eq("notification_status", "processing").eq("notification_attempts", attempt);
  } catch {
    await client.from("inquiries").update({
      notification_status: "failed",
      notification_next_attempt_at: retryAt,
      notification_claimed_at: null,
      notification_error_code: "RESEND_UNAVAILABLE",
    }).eq("id", id).eq("notification_status", "processing").eq("notification_attempts", attempt);
  }
}

function inquiryFromRow(row: InquiryRow): InquiryInput | null {
  const common = {
    name: row.name,
    organization: row.organization ?? "",
    email: row.email,
    phone: row.phone ?? "",
    product: row.product_name ?? "",
    requirements: row.requirements ?? "",
    message: row.message,
    website: "",
    startedAt: Date.now() - 3000,
    submissionKey: row.submission_key,
    turnstileToken: "notification-retry",
    sourcePath: row.source_path || "/",
  };
  if (row.kind === "quote") {
    const parsed = quoteInquirySchema.safeParse({
      ...common,
      kind: row.kind,
      topic: "",
      quantity: row.quantity === null ? "" : String(row.quantity),
    });
    return parsed.success ? parsed.data : null;
  }
  const parsed = contactInquirySchema.safeParse({
    ...common,
    kind: row.kind,
    topic: row.topic ?? "",
    quantity: "",
  });
  return parsed.success ? parsed.data : null;
}

export async function retryDueNotifications() {
  if (!hasNotificationConfiguration()) return 0;
  const client = createAdminClient();
  const now = new Date();
  const nowIso = now.toISOString();
  const staleBefore = new Date(now.getTime() - 15 * 60_000).toISOString();
  const [pending, failed, configurationPending, stale] = await Promise.all([
    client.from("inquiries").select("*").eq("notification_status", "pending").lt("notification_attempts", 5).order("created_at").limit(20),
    client.from("inquiries").select("*").eq("notification_status", "failed").lte("notification_next_attempt_at", nowIso).lt("notification_attempts", 5).order("created_at").limit(20),
    client.from("inquiries").select("*").eq("notification_status", "configuration_pending").lt("notification_attempts", 5).order("created_at").limit(20),
    client.from("inquiries").select("*").eq("notification_status", "processing").lte("notification_claimed_at", staleBefore).lt("notification_attempts", 5).order("created_at").limit(20),
  ]);
  const responses = [pending, failed, configurationPending, stale];
  if (responses.some((response) => response.error)) throw new Error("Notification retry query failed.");

  const entries = [
    ...(pending.data ?? []).map((row) => ({ row, status: "pending" as const, staleBefore: undefined })),
    ...(failed.data ?? []).map((row) => ({ row, status: "failed" as const, staleBefore: undefined })),
    ...(configurationPending.data ?? []).map((row) => ({ row, status: "configuration_pending" as const, staleBefore: undefined })),
    ...(stale.data ?? []).map((row) => ({ row, status: "processing" as const, staleBefore })),
  ].slice(0, 20);

  await Promise.all(entries.map(async ({ row, status, staleBefore: cutoff }) => {
    const inquiry = inquiryFromRow(row);
    if (inquiry) await notifyInquiry(row.id, inquiry, status, row.notification_attempts, cutoff);
  }));
  return entries.length;
}
