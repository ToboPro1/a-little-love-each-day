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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Advent calendar
- All day content lives in src/content/kalender.ts (typed by src/content/types.ts); templates in src/components/advent render it. Why: content and design stay separate, user edits content only.
- Day URLs are /$dag (01–24, also 1–24); missing entries show a "nog even geduld" page.
- Travel destinations live in src/content/reizen.ts; maps use Google Maps JS (managed connector browser key), stable centrum constants outside components to avoid map re-init.
- Scratchcards use a pointer-enabled canvas overlay with design-token colors and an accessible reveal button; reveal progress is measured from erased pixels so repeat strokes cannot inflate progress.
- Interactive day templates own transient play state; shared game-logic helpers are tested separately so prize alignment, puzzle completion and hunt codes stay consistent.
- New photo templates use FotoVak for optional real images or explicit photo slots; the puzzle and day-one memory share one content photo constant to avoid diverging URLs.
- Flight and wheel animations start only on user action and respect reduced motion; photo books use manual paging and swipe with bounded indices.
- Love wheels select the gift named by vastCadeau in day content (falling back to the first gift if unmatched), never randomly; rotation targets that same gift so the pointer and reward agree.
- Adoption ceremonies keep names, portrait, vows and declaration in day content; opening the seal and accepting the adoption are sequential user-controlled states.
- Memory games shuffle only on user start/reset; mismatched cards stay open until manual dismissal so play has no time pressure. Pair IDs and turn validation live in memory-logic.ts for testable matching rules.
