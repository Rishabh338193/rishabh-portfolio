# Vercel deployment checklist

The GitHub import runs the version on the production branch. Local edits and older upload folders do not update that branch. Review and release the updated code through your normal approval process. Keep Supabase variables unset to retain local content until the database is ready.

1. Complete [SETUP.md](SETUP.md) and seed the database locally first. Check that the production branch includes app/supabase.ts and the updated callers.
2. In Vercel project Settings → Environment Variables, select Production. Set SITE_URL to https://rishabh-portfolio-khaki.vercel.app for the current domain. For database mode set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY. For full functionality also set SUPABASE_SECRET_KEY and CONTACT_SECRET as sensitive server values. Keep production secrets out of preview environments.
3. Redeploy the updated version. Check /sitemap.xml, navigation, all seven projects and anonymous denial at /admin. Verify sign-in, a draft invisible to the public, an uploaded file visible only after publication, and contact delivery in the admin inbox. The contact form stores messages without sending email.
4. If reverting to static content, remove the Supabase variables for that environment and redeploy. Changes stored in the database will no longer be displayed.

Check hosting request size limits before large uploads. Outside Vercel the contact form shares one rate limit unless the trusted proxy integration is adapted.
