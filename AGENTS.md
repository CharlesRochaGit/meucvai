<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- AI calls live in src/lib/cv.server.ts via @lovable.dev/ai-gateway (Responses, streamed and collected server-side); why: keeps the key server-only and avoids request timeouts.
- No backend storage: state lives in page memory only; why: v1 scope excludes login, database and history.
- Fabrication guard: findUnsupportedTerms in src/lib/cv.ts flags job terms added to the optimized resume; why: the app must never invent qualifications.
- PDF is built in the browser with jsPDF (dynamic import), real text in one column; why: ATS-readable and SSR-safe.
- Resume imports use dynamically loaded pdfjs-dist (local bundled worker) and mammoth browser extractRawText from user events; why: files stay in the browser and parsing libraries stay outside SSR execution.
- Job images use lazy browser Tesseract OCR with a bundled worker and sequential recognition; why: multiple images stay local and feed the existing editable job field.
- Job links use a validated HTTPS URL and Firecrawl through a server function, then extract only real job content with the existing AI model; why: no credentials leak or fictitious imports from blocked pages.
- AI output is schema-validated and resume generation receives a separate factual audit before display; why: malformed results and unsupported qualifications must not silently become a finished resume.
