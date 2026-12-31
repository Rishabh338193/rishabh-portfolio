import "server-only";
import { createDatabase } from "./supabase";
import { cookies } from "next/headers";
import { defaults, tables, Data } from "./content";
export const { ready, serviceReady, db, serviceDb } = createDatabase({
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY: process.env.SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
});
export const contactReady =
  serviceReady && !!process.env.CONTACT_SECRET?.trim();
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
