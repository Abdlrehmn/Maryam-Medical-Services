import "server-only";

import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export class MissingInquirySecurityConfigurationError extends Error {}

function validIp(value: string | null): string | null {
  const candidate = value?.trim();
  return candidate && !candidate.includes(",") && isIP(candidate) ? candidate : null;
}

export function getTrustedClientIp(headers: Headers): string | null {
  if (process.env.VERCEL === "1") return validIp(headers.get("x-real-ip"));
  if (process.env.CF_PAGES === "1") return validIp(headers.get("cf-connecting-ip"));
  if (process.env.NODE_ENV === "development") {
    return validIp(headers.get("x-real-ip")) ?? "127.0.0.1";
  }
  return null;
}

export function hashClientIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT;
  if (!salt || salt.length < 32) throw new MissingInquirySecurityConfigurationError();
  return createHmac("sha256", salt).update(ip).digest("hex");
}

export function isAllowedInquiryOrigin(request: Request): boolean {
  const configuredOrigin = process.env.ALLOWED_APP_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredOrigin) return process.env.NODE_ENV === "development" && isLocalOrigin(request);

  let allowed: URL;
  try {
    allowed = new URL(configuredOrigin);
  } catch {
    return false;
  }
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!host || host.toLowerCase() !== allowed.host.toLowerCase() || !origin) return false;

  try {
    const actual = new URL(origin);
    return actual.origin === allowed.origin;
  } catch {
    return false;
  }
}

function isLocalOrigin(request: Request): boolean {
  const host = request.headers.get("host")?.toLowerCase();
  const origin = request.headers.get("origin");
  return Boolean(
    host && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)
    && origin && /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin),
  );
}

export async function verifyTurnstile(token: string, ip: string): Promise<"valid" | "invalid" | "unavailable"> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return "unavailable";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) return "unavailable";
    const result: unknown = await response.json();
    if (typeof result !== "object" || result === null || !("success" in result)) return "unavailable";
    const verification = result as { success: unknown; hostname?: unknown; action?: unknown };
    if (verification.success !== true) return "invalid";
    const configuredOrigin = process.env.ALLOWED_APP_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL;
    const expectedHostname = configuredOrigin ? new URL(configuredOrigin).hostname : "localhost";
    if (verification.hostname !== expectedHostname || verification.action !== "inquiry") return "invalid";
    return "valid";
  } catch {
    return "unavailable";
  } finally {
    clearTimeout(timeout);
  }
}
