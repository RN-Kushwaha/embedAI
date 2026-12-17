# EmbedAI

An AI chat widget for Next.js websites, powered by Genkit and Google Gemini.

## About the project

EmbedAI gives visitors a way to ask questions from a floating chat window. The included demo shows how to add the widget to a page. A server-side Genkit flow sends the visitor's message and conversation history to Gemini so it can answer follow-up questions in context.

## Features

- Floating chat launcher with a window that adapts to smaller screens.
- Context-aware replies powered by Google Gemini.
- Conversation history saved in the visitor's browser and restored when the chat reopens.
- Customizable welcome message, colors, typography, and assistant prompt.

## Development setup

Use Node.js 22 or newer with npm. To generate chat replies, create a [Gemini API key in Google AI Studio](https://aistudio.google.com/apikey).

1. Clone the repository and install dependencies.

   ```bash
   git clone https://github.com/RN-Kushwaha/embedAI.git
   cd embedAI
   npm ci
   ```

2. Create a `.env.local` file in the project root and add your API key. Keep this file local.

   ```dotenv
   GEMINI_API_KEY=your_gemini_api_key
   ```

3. Start the development server.

   ```bash
   npm run dev
   ```

4. Open [localhost:9002](http://localhost:9002), click the chat button in the bottom-right corner, and send a message. Reload the page and reopen the widget to check that the conversation was saved.

### Development commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 9002. |
| `npm run typecheck` | Run TypeScript checks. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build after building. |

## Use the widget

Add `ChatWidget` to a page or shared layout in this Next.js app. For a working example, see the [demo page](src/app/page.tsx).

```tsx
import { ChatWidget } from '@/components/chat/ChatWidget';

export default function Page() {
  return (
    <main>
      <h1>Welcome</h1>
      <ChatWidget />
    </main>
  );
}
```

The widget calls a Next.js Server Action, so run it with a Next.js server and configure the Gemini key on that server.

## Customize the widget

| To change | Edit |
| --- | --- |
| Welcome message for new conversations | [`src/lib/config.ts`](src/lib/config.ts) |
| Colors and typography | [`src/app/globals.css`](src/app/globals.css) and [`tailwind.config.ts`](tailwind.config.ts) |
| Chat layout and components | [`src/components/chat/`](src/components/chat/) |
| Instructions used for replies | [`src/ai/flows/context-aware-responses.ts`](src/ai/flows/context-aware-responses.ts) |
| Default Gemini model | [`src/ai/genkit.ts`](src/ai/genkit.ts) |

The code currently requests `googleai/gemini-2.5-flash`. Google routes requests for that retired model to Gemini 3.5 Flash-Lite. See the [Gemini model deprecation notes](https://ai.google.dev/gemini-api/docs/deprecations#gemini-2.5-flash-models).

## Support

For setup questions, bug reports, or feature requests, open a [GitHub issue](https://github.com/RN-Kushwaha/embedAI/issues). For bugs, include what you expected, what happened, and the steps to reproduce it.

### Buy Me a Coffee

If EmbedAI helps with your project, you can support its development with a coffee.

<a href="https://www.buymeacoffee.com/RNkushwaha">
  <img align="left" src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="50" width="210" alt="Buy RN Kushwaha a coffee" />
</a>
<br clear="left" />

## Contributing

Fork the repository, create a branch for your change, and open a pull request describing how you tested it. Run `npm run typecheck` before submitting code changes.

## Credits

- Project by [RN Kushwaha](https://github.com/RN-Kushwaha).
- Started from a Firebase Studio template and built with [Next.js](https://nextjs.org/), [React](https://react.dev/), and [TypeScript](https://www.typescriptlang.org/).
- AI responses powered by [Genkit](https://genkit.dev/) and [Google Gemini](https://ai.google.dev/).
- UI built with [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), and [Radix UI](https://www.radix-ui.com/), with icons from [Lucide](https://lucide.dev/).
