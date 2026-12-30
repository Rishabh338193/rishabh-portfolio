import { login } from "../../actions";
import { ready } from "../../db";
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main>
      <h1>Administrator</h1>
      {!ready ? (
        "Configure Supabase to sign in."
      ) : (
        <form action={login}>
          <input required name="email" placeholder="Email" type="email" />
          <input
            required
            name="password"
            placeholder="Password"
            type="password"
          />
          <button>Sign in</button>
          {(await searchParams).error && "Access denied"}
        </form>
      )}
    </main>
  );
}
