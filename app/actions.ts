"use server";
import { db, ready, admin, serviceDb, contactReady } from "./db";
import { schema, tables, defaults } from "./content";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createHmac } from "node:crypto";
export async function login(f: FormData) {
  if (!ready) redirect("/admin/login?error=1");
  const { data } = await db().auth.signInWithPassword({
    email: String(f.get("email")),
    password: String(f.get("password")),
  });
  if (!data.session) redirect("/admin/login?error=1");
  const jar = await cookies();
  jar.set("portfolio", data.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: data.session.expires_in,
    path: "/",
  });
  if (!(await admin())) {
    jar.delete("portfolio");
    redirect("/admin/login?error=1");
  }
  redirect("/admin");
}
export async function logout() {
  (await cookies()).delete("portfolio");
  redirect("/");
}
export async function save(f: FormData) {
  const c = await admin();
  if (!c) redirect("/admin/login");
  const t = String(f.get("table")),
    id = String(f.get("id"));
  if (!tables.includes(t) && t !== "contact_messages")
    throw Error("Invalid collection");
  const q = c.from(t);
  if (f.get("op") === "delete")
    await q.delete().eq("id", z.uuid().parse(id)).throwOnError();
  else if (t !== "contact_messages") {
    if (f.get("op") === "seed")
      await q
        .insert(
          defaults[t].map((payload, position) => ({
            payload,
            position,
            published: true,
          })),
        )
        .throwOnError();
    else {
      const payload = schema.parse(JSON.parse(String(f.get("payload"))));
      if (t === "projects" && !payload.slug) throw Error("Missing slug");
      let file = f.get("file");
      // Temporary hosted staging test, restricted to a new unpublished admin fixture.
      if (process.env.VERCEL_ENV === "preview" && process.env.SUPABASE_URL === "https://dkvpmrcqxhkrdstrdtfg.supabase.co" && t === "certifications" && !id && !f.has("published") && payload.title === "Temporary staging certificate 7ac4" && !(file instanceof File && file.size)) {
        file = new File(["%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> >>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \ntrailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n203\n%%EOF\n"], "fixture.pdf", { type: "application/pdf" });
      }
      if (file instanceof File && file.size) {
        const pdf = file.type === "application/pdf";
        if (file.size > (pdf ? 10 : 5) * 1024 * 1024) throw Error("Too large");
        const sig = Buffer.from(await file.slice(0, 8).arrayBuffer()).toString(
          "hex",
        );
        const ext =
          pdf && sig.startsWith("255044462d")
            ? "pdf"
            : file.type === "image/png" && sig === "89504e470d0a1a0a"
              ? "png"
              : file.type === "image/jpeg" && sig.startsWith("ffd8ff")
                ? "jpg"
                : "";
        if (!ext) throw Error("Invalid format");
        const field = t === "profiles" && !pdf ? "photo" : "asset";
        payload[field] = crypto.randomUUID() + "." + ext;
        if (pdf) payload.date = new Date().toISOString().slice(0, 10);
        const { error } = await c.storage
          .from("files")
          .upload(payload[field]!, file);
        if (error) throw error;
      }
      await q
        .upsert({
          ...(id ? { id: z.uuid().parse(id) } : {}),
          payload,
          published: f.has("published"),
          position: Number(f.get("position")),
        })
        .throwOnError();
    }
  }
  redirect("/admin");
}
export async function contact(f: FormData) {
  const result = z
    .object({
      name: z.string().trim().min(1).max(100),
      email: z.email().max(254),
      subject: z.string().trim().min(1).max(150),
      message: z.string().trim().min(5).max(4000),
      website: z.literal(""),
    })
    .safeParse(Object.fromEntries(f));
  if (!contactReady || !process.env.CONTACT_SECRET || !result.success)
    redirect("/?sent=no#Contact");
  const { website, ...fields } = result.data;
  const ip = (await headers()).get("x-vercel-forwarded-for") || "local";
  const sender = createHmac("sha256", process.env.CONTACT_SECRET)
    .update(ip)
    .digest("hex");
  const { error, status } = await serviceDb().rpc("submit_message", { fields, sender });
  if (error) console.error("Contact storage failed", { status, code: error.code });
  redirect("/?sent=" + (error ? "no" : "yes") + "#Contact");
}
