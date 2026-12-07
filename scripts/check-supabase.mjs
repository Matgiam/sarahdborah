import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const pub = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const sec = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("URL:", url);
console.log("publishable length:", pub?.length, "secret length:", sec?.length);

const anon = createClient(url, pub, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const admin = createClient(url, sec, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const content = await anon.from("site_content").select("id,updated_at").limit(5);
console.log(
  "anon site_content:",
  content.status,
  content.error?.message ?? JSON.stringify(content.data),
);

const admins = await admin.from("admins").select("user_id");
console.log(
  "secret admins:",
  admins.status,
  admins.error?.message ?? JSON.stringify(admins.data),
);

const users = await admin.auth.admin.listUsers({ perPage: 50 });
console.log(
  "secret listUsers:",
  users.error?.message ??
    JSON.stringify(users.data?.users?.map((u) => ({ id: u.id, email: u.email }))),
);

const buckets = await admin.storage.listBuckets();
console.log(
  "secret buckets:",
  buckets.error?.message ?? JSON.stringify(buckets.data?.map((b) => b.name)),
);
