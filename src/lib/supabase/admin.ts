import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

export class MissingSupabaseConfigurationError extends Error {
  constructor() {
    super("Supabase server configuration is unavailable.");
    this.name = "MissingSupabaseConfigurationError";
  }
}

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) throw new MissingSupabaseConfigurationError();

  return createClient<Database>(url, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
