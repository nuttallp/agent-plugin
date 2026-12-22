# Clypmint for Claude

Edit videos by talking to Claude. Send your own footage and say what you want: cuts, captions, titles, b-roll, a podcast cut into clips, or an edit in the style of a reference video. No footage? Make a faceless video from an idea or a script. Clypmint holds the project and renders it, Claude makes the changes you ask for, and the same project opens in Clypmint Studio.

## Install in Claude Code

```text
/plugin marketplace add nuttallp/agent-plugin
/plugin install clypmint@clypmint
```

Authenticate the Clypmint connection when prompted. To use the remote tools without the bundled workflow, run:

```sh
claude mcp add --transport http clypmint https://clypmint.com/mcp
```

The plugin includes a Node.js 18+ upload helper for a local video you explicitly select. It uses the private upload link returned by Clypmint; it does not read saved credentials.

## Install in Claude on the web and desktop

Open **Customize → Plugins → Add → Add marketplace → Add from a repository**, enter `nuttallp/agent-plugin`, then add Clypmint and sign in to your Clypmint account. This brings the skills and the connection together.

For the connection alone, open **Customize → Connectors → Add custom connector** and enter `https://clypmint.com/mcp`. Existing connections can discover new tools using **More options → Refresh tools list**. Refreshing tools does not grant new publishing permissions.

This repository is the Clypmint-authored integration. Directory submission and Anthropic verification are separate processes; this README does not claim directory approval.

## Try it

- “Show me video editing styles.”
- “Edit this clip with readable captions and fast cuts.”
- “Make a 30-second faceless video from this script.”
- “Plan a month of faceless videos about budgeting for nurses. Show the scripts and credit quote before making anything.”
- “Clip this podcast into vertical shorts.”
- “Make this an ad with 3 hooks, vertical and square.”
- “Edit my video the way this one is edited: <link>.”
- “Fix the brand name in the captions, and remember how it is spelled.”
- “Make the opening of my latest video faster.” · “Undo that.”
- “How many credits do I have left?”

Seven skills come with it. `clypmint-video-editing` is the main one, and `canvas-editing` changes a video step by step. `clip-podcast-into-shorts`, `ad-with-three-hooks` and `month-of-faceless-posts` are recipes. `copy-reference` edits your footage the way a reference video is edited. `post-trial-reels` posts Instagram trial reels.

Claude asks for a decision only when it changes the result. Footage goes in by a public link or a private upload page that works for 2 hours. Where a tool lists `dry_run`, it checks a request before anything starts. The plugin does not read your whole conversation or your files on its own.

## Scheduling and recurring work

Scheduling requires a publishing-enabled Clypmint account, separate publishing consent and connected social accounts. Availability is currently a limited rollout. A provider-confirmed schedule is distinct from a draft, a pending request or an actual published post.

Recurring creative work runs through the host’s supported scheduler. Claude Code alone does not provide an always-on cloud schedule. Set the creative brief, cadence, timezone, generation limit and publication policy in chat. The workflow keeps an occurrence ledger, reuses operation IDs after interruptions, and reports failures. It never treats a written plan as an active automation. Approved publication appointments continue at the publishing provider after the chat closes.

Editing, style copying and downloads follow the linked account’s existing limits. The plugin does not sell subscriptions or change billing.

## What runs locally

The skills are readable instructions, with no background hooks or package installation. The optional `upload.mjs` helper runs only for a local file the user selects. It reads that file, checks the private Clypmint upload link, obtains a signed upload destination from Clypmint, and sends the selected file there. It does not scan folders, read environment credentials, or upload other files. The MCP connection sends tool arguments to `https://clypmint.com/mcp` over HTTPS after account authorization.

## Data handling

The connected service reads and stores the account identity, media, briefs, transcripts, project edits and preferences explicitly sent to Clypmint. These can contain personal data. It does not read an entire Claude conversation. Uploaded source material, finished renders and project messages remain for the account's lifetime unless the user removes them or deletes the account, subject to the exceptions in the [privacy policy](https://clypmint.com/legal/privacy).

The optional local upload helper sends the one selected file to `https://clypmint.com/api/studio/upload/` and Clypmint-issued signed Amazon S3 or Google Cloud Storage upload URLs. The temporary code comes from the explicit upload link, not a credential store; it is sent only to Clypmint's own API. HTTPS is required and redirects are refused. No other local files are inspected. Processing providers used by the hosted service are disclosed in the privacy policy. This integration is intended for adult creators and businesses.

## Privacy and support

The server receives explicitly supplied media, editing instructions and selected project/account identifiers. Authorized publishing sends selected media and metadata to Clypmint’s scheduling provider and the connected destination. Credentials stay in the supported account connection flow. Do not commit access tokens, private upload links, signed media URLs or reviewer credentials.

[Privacy policy](https://clypmint.com/legal/privacy) · [Terms](https://clypmint.com/legal/terms) · [Documentation](https://clypmint.com/claude) · [Support](mailto:parker@clypmint.com)

The integration files are MIT licensed. The hosted Clypmint service and its account rights are separate.
