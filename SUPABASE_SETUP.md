# CARZARO public accounts and backend

1. Create a Supabase project at https://supabase.com/dashboard.
2. Open SQL Editor and run the complete file supabase/schema.sql.
3. Copy .env.example to .env.local in the project root.
4. Add your Supabase Project URL and publishable or anon key.
5. Run npm install and npm run dev, then open /account.
6. Configure email confirmation and allowed redirect URLs in Supabase Auth settings.

Never put the Supabase service role key in a browser environment or commit it to GitHub.

The account page supports Supabase registration and sign in once configured. The SQL creates public profiles, posts, likes, comments, spots and image buckets with row level security. The current feed, profile and scanner still keep their working prototype data in browser storage. Connect these screens to the Supabase tables and storage before announcing public multi-user posting. The built-in vehicle catalogue has reference specifications and indicative price ranges, not live market values. AI photo recognition and live valuations require separately selected services and API credentials.
