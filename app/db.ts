import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { defaults, tables, Data } from "./content";
const url = process.env.SUPABASE_URL,
  key = process.env.SUPABASE_ANON_KEY;
export const ready = !!(url && key);
export function db(jwt?: string) {
  return createClient(url!, key!, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: jwt ? { Authorization: "Bearer " + jwt } : {} },
  });
}
export async function admin() {
  const token = (await cookies()).get("portfolio")?.value;
  if (!ready || !token) return;
  const client = db(token);
  const { data } = await client.auth.getUser(token);
  if (
    data.user &&
    (
      await client
        .from("admin_users")
        .select()
        .eq("id", data.user.id)
        .maybeSingle()
    ).data
  )
    return client;
}
export async function read(): Promise<Data> {
  if (!ready) return defaults;
  const c = db();
  return Object.fromEntries(
    await Promise.all(
      tables.map(async (t) => {
        const { data, error } = await c
          .from(t)
          .select("payload")
          .eq("published", true)
          .order("position");
        if (error) throw error;
        return [t, data.map((r) => r.payload)];
      }),
    ),
  );
}
