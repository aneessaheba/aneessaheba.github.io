# Anees Saheba Guddi · Portfolio

Personal site at [aneessaheba.github.io](https://aneessaheba.github.io). One page with projects, experience and skills, plus two interactive parts:

- **Chat with me**: an AI assistant that answers questions about Anees, powered by Google Gemini through a small Cloudflare Worker.
- **Play me at chess**: a full chess game against a bot that runs in the visitor's browser.

Built with React, Vite and Tailwind CSS. Deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Run it locally

```bash
npm install
npm run dev
```

## Update the content

Everything on the page comes from one file: [`src/data/profile.js`](src/data/profile.js). Edit it to add a project, change a link or update the bio. The chat AI reads the same file, so redeploy the worker (step 3 below) after changing it.

Replace `public/profile.jpeg` and `public/resume.pdf` to change the photo and résumé.

## Turn on the AI chat (one-time, about 5 minutes, free)

The site can't hold an API key safely, because everything on GitHub Pages is public. A small Cloudflare Worker keeps the key and passes questions to Gemini. Until this is set up, the chat still works but gives simpler built-in answers.

1. **Get a Gemini API key.** Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey), sign in and create a key. The free tier is enough; don't add billing.
2. **Create a free Cloudflare account** at [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up).
3. **Deploy the worker.** From this folder:

   ```bash
   cd worker
   npx wrangler login                       # opens the browser once
   npx wrangler secret put GEMINI_API_KEY   # paste the key from step 1
   npx wrangler deploy
   ```

   The last command prints the worker's address, like `https://anees-portfolio-chat.<your-name>.workers.dev`.
4. **Tell the site where the worker is.** Paste that address into [`src/config.js`](src/config.js):

   ```js
   export const CHAT_API_URL = 'https://anees-portfolio-chat.<your-name>.workers.dev';
   ```

5. Commit and push. The chat header changes from "Quick-answer mode" to "Answers from her portfolio".

Good to know:

- The worker only accepts requests from `aneessaheba.github.io` and localhost, limits each visitor to 20 messages per 10 minutes, and tells the AI to answer only from the profile data.
- To use a different Gemini model or allow another domain, edit `worker/wrangler.toml` and run `npx wrangler deploy` again.
- If Gemini is down or over its free quota, the chat falls back to the built-in answers automatically.

## Where things are

```
src/data/profile.js      all site content
src/components/          page sections and the chat panel
src/chess/               chess board, game logic and the bot engine
src/lib/                 chat client and built-in fallback answers
src/config.js            chat backend address
worker/                  Cloudflare Worker that talks to Gemini
```
