import assert from "node:assert/strict";
import test from "node:test";
import { createDatabase } from "./app/supabase.ts";

const base = {
  SUPABASE_URL: "https://portfolio.invalid",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_fixture",
};
const config = { ...base, SUPABASE_SECRET_KEY: "sb_secret_fixture" };
const jwt = "fixture.user.session";

test("absent, incomplete and swapped configuration fails closed", () => {
  for (const settings of [
    {},
    { SUPABASE_SECRET_KEY: config.SUPABASE_SECRET_KEY },
    { ...config, SUPABASE_PUBLISHABLE_KEY: config.SUPABASE_SECRET_KEY },
  ]) {
    const clients = createDatabase(settings);
    assert.equal(clients.ready, false);
    assert.throws(() => clients.db());
    assert.throws(() => clients.serviceDb());
  }
  for (const settings of [
    base,
    { ...base, SUPABASE_SECRET_KEY: base.SUPABASE_PUBLISHABLE_KEY },
  ]) {
    const clients = createDatabase(settings);
    assert.equal(clients.ready, true);
    assert.equal(clients.serviceReady, false);
    assert.throws(() => clients.serviceDb());
  }
});

test("real SDK uses separate API keys and only user sessions as bearer tokens", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const req = new Request(input, init);
    calls.push([
      new URL(req.url).pathname,
      req.headers.get("apikey"),
      req.headers.get("authorization"),
    ]);
    return Response.json({}, { status: 200 });
  });
  const { db, serviceDb } = createDatabase(config);
  await db().from("projects").select();
  await db().auth.signInWithPassword({
    email: "fixture@example.invalid",
    password: "fixture",
  });
  await db(jwt).auth.getUser(jwt);
  await db(jwt).from("admin_users").select();
  await db(jwt)
    .storage.from("files")
    .upload("fixture.png", new Blob(["fixture"]));
  await serviceDb().rpc("submit_message", { fields: {}, sender: "fixture" });
  await serviceDb().storage.from("files").download("fixture.pdf");
  const pub = base.SUPABASE_PUBLISHABLE_KEY,
    secret = config.SUPABASE_SECRET_KEY,
    bearer = "Bearer " + jwt;
  assert.deepEqual(calls, [
    ["/rest/v1/projects", pub, null],
    ["/auth/v1/token", pub, null],
    ["/auth/v1/user", pub, bearer],
    ["/rest/v1/admin_users", pub, bearer],
    ["/storage/v1/object/files/fixture.png", pub, bearer],
    ["/rest/v1/rpc/submit_message", secret, null],
    ["/storage/v1/object/files/fixture.pdf", secret, null],
  ]);
});
