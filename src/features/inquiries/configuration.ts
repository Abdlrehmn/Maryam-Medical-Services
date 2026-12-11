export function getMissingInquiryConfiguration(environment: Record<string, string | undefined>) {
  const missing: string[] = [];
  if (!environment.NEXT_PUBLIC_SUPABASE_URL) missing.push("supabase_url");
  if (!environment.SUPABASE_SECRET_KEY) missing.push("supabase_secret");
  if (!environment.TURNSTILE_SECRET_KEY) missing.push("turnstile_secret");
  if (!environment.IP_HASH_SALT || environment.IP_HASH_SALT.length < 32) missing.push("ip_hash_salt");
  if (!environment.ALLOWED_APP_ORIGIN && !environment.NEXT_PUBLIC_SITE_URL && environment.NODE_ENV === "production") {
    missing.push("allowed_app_origin");
  }
  return missing;
}

export function hasInquiryNotificationConfiguration(environment: Record<string, string | undefined>) {
  return Boolean(environment.RESEND_API_KEY && environment.RESEND_FROM_EMAIL && environment.INQUIRY_NOTIFICATION_EMAIL);
}
