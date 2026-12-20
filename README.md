# CARZARO
The Automotive Community.

CARZARO is a responsive automotive community prototype built with Next.js, React, TypeScript and Tailwind CSS.

## Included
- Discover with vehicle categories, search and filters
- Community feed with local post creation, likes and comments
- Vehicle scanner with photo upload, live camera capture and AI image identification
- Editable scan results, catalogue specifications when a matching model exists, and Spot Library saving
- Personal Spot Library
- Editable profile
- Responsive desktop sidebar and mobile navigation
- Browser local storage for prototype data

## Run locally
```bash
npm install
npm run dev
```

## Enable AI vehicle recognition
1. Create an API key in the OpenAI platform.
2. Add `OPENAI_API_KEY=your_secret_key` to your Codespaces secrets or local `.env.local` file.
3. Restart the development server.
4. Open `/scan`, take or upload a clear vehicle photo, then choose Identify vehicle with AI.

Optional: set `CARZARO_VISION_MODEL` to a vision capable model available to your API account. The default is `gpt-4o-mini`.

The secret key is used only by the server route at `/api/scan`. Never add it to a `NEXT_PUBLIC_*` variable or commit it to GitHub.

## Prototype limitations
AI identifies visible vehicle details from a still image. Live camera mode lets the user frame and capture a photo, then sends that photo for analysis. It is not continuous video recognition. AI model and year suggestions need user review. Engine, power and value details appear only when a catalogue match exists. The current catalogue is a starter catalogue, not a complete global vehicle database. Market values are not live prices.

Community posts, messages, collections and scan gallery data are still partly browser local storage. Production use still needs full cloud persistence, a verified vehicle catalogue, moderation, security review and app store deployment.
