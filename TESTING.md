Production build passed. Run npm start -- -p 3100 then npm test with Google Chrome installed. Passed at 375, 768, 1024 and 1440 px for horizontal overflow and navigation visibility, plus mobile menu opening, seven project pages, IoT filtering, research, resume, admin redirect, missing asset denial and page errors. Inspected desktop screenshot. Chrome initially rejected navigation to an empty 404. Direct HTTP assertion confirmed 404.

Pending on a configured instance: verify anonymous and non-admin writes fail, drafts stay private, allowlisted CRUD survives reload, invalid signatures and oversized files fail, PDF preview works and contact validation, persistence and fourth-request throttling hold. Lighthouse not measured.

## Modern Supabase keys

Run `node --test supabase.test.mjs` on Node 24+ with the existing dependencies. Both tests passed using synthetic configuration and a mocked fetch transport. They check unavailable and swapped keys, public queries, password sign-in, user lookup, authorized queries and uploads, privileged RPC and file download request headers. They do not test hosted authorization or response handling.

The isolated production build and TypeScript checks passed without credentials. Loopback checks passed for local project content, social links, hidden contact form, anonymous admin redirect, unavailable login and file denial. Live Supabase checks above remain pending.
