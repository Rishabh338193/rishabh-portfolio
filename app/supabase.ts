import { createClient } from "@supabase/supabase-js";

type Config = {
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  SUPABASE_SECRET_KEY?: string;
};

// Only app/db.ts supplies runtime configuration. Tests use isolated fixtures.
export function createDatabase(config: Config) {
  const url = config.SUPABASE_URL?.trim();
  const publishable = config.SUPABASE_PUBLISHABLE_KEY?.trim();
  const secret = config.SUPABASE_SECRET_KEY?.trim();
  const ready = Boolean(url && publishable?.startsWith("sb_publishable_"));
  const serviceReady = ready && !!secret?.startsWith("sb_secret_");

  function client(key: string, jwt?: string) {
    return createClient(url!, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
        // Some SDK transports duplicate the API key as a fallback bearer.
        // Preserve real user JWTs and keep opaque keys in apikey only.
        fetch(input, init) {
          const headers = new Headers(
            init?.headers ??
              (input instanceof Request ? input.headers : undefined),
          );
          if (headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });
  }

  return {
    ready,
    serviceReady,
    db(jwt?: string) {
      if (!ready) throw new Error("Supabase public client unavailable");
      return client(publishable!, jwt);
    },
    serviceDb() {
      if (!serviceReady) throw new Error("Supabase service client unavailable");
      return client(secret!);
    },
  };
}
