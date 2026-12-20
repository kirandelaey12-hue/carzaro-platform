# CARZARO Supabase setup

## 1. Supabase project
Create a project at https://supabase.com/dashboard.

## 2. Database
Open SQL Editor in Supabase. Run the complete `supabase/schema.sql` file once.

## 3. Add your local credentials
In the Codespaces terminal, from the CARZARO project root, run:

```bash
npm run setup:supabase
```

The script asks for:
- Project URL, found in Supabase Project Settings, API.
- Publishable key, or the legacy anon key, found in the same API settings.

It creates `.env.local` in the project root, next to `package.json`. Do not create a folder named `.env.local`. Do not upload this file to GitHub. The repository ignores it automatically.

## 4. Restart the app
Stop the running server with Ctrl+C, then run:

```bash
npm run dev
```

Open http://localhost:3000/account.

## If it still says Supabase is not connected
Run these commands from the project root:

```bash
pwd
ls -la .env.local
```

The first command should show the CARZARO project directory. The second should show a file, not a directory. If it says the file is missing, run `npm run setup:supabase` again.

## Security
Never use the Supabase service role or secret key in this browser app. Use only the Project URL and publishable key, or legacy anon key. Never commit `.env.local`.

## Current app status
The account page supports Supabase registration and sign in after configuration. The SQL creates profiles, posts, likes, comments, spots and storage buckets with row level security. The current feed, profile and scanner still use browser storage until those screens are connected to Supabase. The vehicle catalogue contains reference specifications and indicative price ranges, not live market values. AI photo recognition and live valuations require separately selected services and API credentials.
