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

- Plaza scene: use one aspect-preserved panorama inside react-zoom-pan-pinch; background, photo decor and #characters-layer move together, while #ui-layer stays fixed. Why: camera movement must not detach the characters or alter the scene perspective.
- Photo decoration uses original CDN asset pointers and CSS crops, separate from the clean background. Why: preserves the artist's features and allows future replacements without regenerating portraits.
- Characters: 2D transparent sprites + CSS keyframe actions (idle/walk/wave) in src/components/plaza/Character.tsx; movement and look-at in useCrowd.ts; characters never push each other (others are real users), overlap is handled by depth layering (zIndex from y), positioned in % with depth scaling. Why: user wants non-3D, animation-ready characters.
