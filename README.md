# Alliance Group Premium Site

Premium multilingual website for Alliance Group, Szczecin.

## Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react
- shadcn-style components
- Telegram Bot API lead delivery
- Perplexity-ready LLM chat route

## Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Create `.env.local` in the project root:

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
PERPLEXITY_API_KEY=
API_TOKEN=
PERPLEXITY_MODEL=sonar
```

`PERPLEXITY_API_KEY` is preferred. `API_TOKEN` is supported as fallback.

## API routes

- `POST /api/lead` — sends form leads to Telegram.
- `POST /api/chat` — uses Perplexity if a key exists, otherwise safe mock mode.

## Legal safety

The assistant prompt forbids guarantees, fake documents, illegal shortcuts and bypassing the law. It keeps responses informational and encourages booking a consultation.

## Credits

Сайт сделан Daniil Babenko — https://t.me/flowtruth9
