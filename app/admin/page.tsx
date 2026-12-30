import { admin } from "../db";
import { redirect } from "next/navigation";
import { tables, defaults } from "../content";
import { logout, save } from "../actions";
export default async function Admin() {
  const c = await admin();
  if (!c) redirect("/admin/login");
  return (
    <main>
      <form action={logout}>
        <button>Sign out</button>
      </form>
      {await Promise.all(
        [...tables, "contact_messages"].map(async (table) => {
          const messages = table === "contact_messages";
          const { data } = await c
            .from(table)
            .select()
            .order(messages ? "created_at" : "position")
            .throwOnError();
          return (
            <details key={table}>
              <summary>
                {table} ({data.length})
              </summary>
              {[...data, ...(messages ? [] : [{}])].map((r) => (
                <form key={r.id || "new"} action={save}>
                  <input type="hidden" name="table" value={table} />
                  <input type="hidden" name="id" value={r.id || ""} />
                  {messages ? (
                    <pre>{JSON.stringify(r.fields, null, 2)}</pre>
                  ) : (
                    <>
                      <textarea
                        name="payload"
                        rows={10}
                        defaultValue={JSON.stringify(
                          r.payload ||
                            defaults[table][0] || { title: "", body: "" },
                          null,
                          2,
                        )}
                      />
                      <input type="file" name="file" accept=".jpg,.png,.pdf" />
                      <label>
                        Order{" "}
                        <input
                          type="number"
                          name="position"
                          defaultValue={r.position || 0}
                        />
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          name="published"
                          defaultChecked={r.published}
                        />{" "}
                        Published
                      </label>
                      <button>{r.id ? "Update" : "Create"}</button>
                      {!data.length && defaults[table].length > 0 && (
                        <button name="op" value="seed">
                          Import defaults
                        </button>
                      )}
                    </>
                  )}
                  {r.id && (
                    <button name="op" value="delete">
                      Delete
                    </button>
                  )}
                </form>
              ))}
            </details>
          );
        }),
      )}
    </main>
  );
}
