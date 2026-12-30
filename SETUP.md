# Supabase setup

Use Node 24+ with the locked dependencies. With dependencies already present, run `npm run dev`. No Supabase account is required to serve app/content.ts and social links. For this mode leave all Supabase variables unset.

## Prepare a database before enabling production

1. In a new Supabase project, keep the Data API enabled for the public schema. Run migration.sql once in the SQL Editor. If this schema already exists, skip migration. Key changes alone require no SQL changes. The SQL role named service_role is still needed for the message RPC even with a modern secret key.
2. Follow [ADMIN_SETUP.md](ADMIN_SETUP.md) to disable public signups, confirm an Auth user and allowlist its UUID.
3. In the project Connect dialog find the project URL. In Settings → API Keys use the current publishable key and create a dedicated secret key for this server. See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys). Use keys from the same project. Do not use personal access tokens, JWT signing keys or database passwords.
4. Copy .env.example to .env.local for local setup. Supply values privately in the server environment. Never commit them, paste them in chat, or add NEXT_PUBLIC_ prefixes.

| Variable | Purpose |
| --- | --- |
| SUPABASE_URL | HTTPS project URL, without a REST path |
| SUPABASE_PUBLISHABLE_KEY | sb_publishable_ prefix, used for published reads, sign-in and user-authorized admin work |
| SUPABASE_SECRET_KEY | sb_secret_ prefix, server only, used for published private file downloads and the contact RPC |
| CONTACT_SECRET | Independent, stable random value for contact rate limiting. Generate privately with a password manager using at least 32 random bytes. |
| SITE_URL | Site origin without a trailing slash, used for sitemap links. Match the local port in development. |

5. Restart Next. Sign in at /admin/login locally and use Import defaults for every collection that offers it, especially profiles, site_settings and projects. Imports publish the defaults. Verify seven projects, navigation and profile before enabling production. Empty collections have no automatic fallback. A database query failure can interrupt page rendering.
6. Follow [DEPLOYMENT.md](DEPLOYMENT.md) when ready.

## Configuration behavior

The URL and a recognized publishable prefix activate database mode. Absent or unrecognized public configuration leaves the site in local mode. Prefix checks cannot verify a key's validity or its project. Without a recognized secret key, file downloads return 404 and the contact form stays hidden. Set both the secret key and CONTACT_SECRET to enable the form. Uploads run as the allowlisted user, so configure downloads before publishing file references.

This version ignores SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY. Replace those settings with the current variables and newly issued key types before switching versions. Do not rename legacy JWT values. Do not disable legacy keys until all other consumers have migrated. Secret keys bypass row-level security. Public reads and authenticated edits use the publishable client with RLS, and only user access tokens go in the bearer header.
