# KC/F Banquet — Streamer Awards 🏆

A dark-mode, Twitch-style live chat app for the KC/F Banquet Streamer Awards event.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main chat page — users set a username and chat live |
| `/tv` | TV/Display view — full-screen award presentation with live chat sidebar |

## Features

- 🎭 **Username picker** — choose any name, no account needed
- 💬 **Live chat** — Twitch-style message feed with colored usernames and badges
- 😂 **Emote panel** — quick-insert popular emotes (PogChamp, LUL, Kappa, etc.)
- 🏆 **TV Display view** — shows current award category, winner slot, and scrolling chat
- 📱 **Fully responsive** — optimized for mobile and desktop
- 🌙 **Dark mode** — purple/gold streamer aesthetic

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

No environment variables needed.

## Customization

- **Award categories**: Edit `AWARDS` array in `src/pages/AdminPage.jsx`
- **Mock seed messages**: Edit `MOCK_MESSAGES` in `src/App.jsx`
- **Colors/theme**: Edit CSS variables in `src/index.css`
- **Fonts**: Change Google Fonts imports in `index.html`

> **Note:** Chat is currently local-state only (messages persist within a session/tab). For real multi-user sync, integrate a backend like Supabase Realtime, Firebase, or Ably.
