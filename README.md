# Clypmint Agent Plugin

Edit videos by chatting: cuts, captions, styles, podcast clips and changes, in ChatGPT, Claude, Claude Code and Codex. One plugin gives your assistant the Clypmint connection and the skills that tell it how to use it. Say what you want, watch the result, ask for changes, and open the same project in [Clypmint Studio](https://clypmint.com/studio).

[![Package validation](https://github.com/nuttallp/agent-plugin/actions/workflows/package.yml/badge.svg)](https://github.com/nuttallp/agent-plugin/actions/workflows/package.yml) [![Security checks](https://github.com/nuttallp/agent-plugin/actions/workflows/repository-security.yml/badge.svg)](https://github.com/nuttallp/agent-plugin/actions/workflows/repository-security.yml)

## Install

### Claude Code

```text
/plugin marketplace add nuttallp/agent-plugin
/plugin install clypmint@clypmint
```

Use `/mcp` to sign in to your Clypmint account, then start a new session.

### Claude on the web and desktop

Open **Customize → Plugins → Add → Add marketplace → Add from a repository**, enter `nuttallp/agent-plugin`, then add Clypmint and sign in to your Clypmint account.

### Codex and ChatGPT Work on desktop

```sh
codex plugin marketplace add nuttallp/agent-plugin --ref main
codex plugin add clypmint@clypmint
```

Enable Clypmint in the desktop Plugins page, complete account sign-in, and start a new chat. No separate skill installation is needed. Git marketplace support depends on the host surface; these commands run on your computer, not in a browser-only conversation.

### ChatGPT in the browser, or only the connection

Use [Clypmint setup](https://clypmint.com/integrations) for your host. The hosted endpoint is `https://clypmint.com/mcp` and uses your Clypmint account's OAuth connection.

A **full plugin** bundles tools and skills. A **custom MCP connection** exposes tools but does not automatically install skills from GitHub. For OpenAI distribution, Clypmint's server supplies five skills during the developer portal's Scan Tools step; installed plugins receive the reviewed version. Claude distributes the skills and MCP connection together through the Git-hosted plugin bundle. Public directory review and publication are separate from this repository's availability.

## Claude directory editing edition

`plugins/clypmint-editing/` is a separate, smaller edition for editing your own footage and the videos already in your account. It has its own sign-in and 20 tools. It does not generate video, pictures, music or voice, read files from the chat, publish posts, run scripts on your computer or fetch skills. See [Clypmint Editing](https://clypmint.com/claude/editing). Repository availability is separate from directory review, approval and publication.

## Try it

- “Use Clypmint to edit this video. Show me the styles first.”
- “Make a 30-second vertical video from my approved script.”
- “Turn my podcast into Shorts with complete thoughts.”
- “Clip the 3 best moments about thyroid from this podcast, then use clip 2 as the intro of my video.”
- “Make an ad with three hooks, then revise the strongest one.”
- “Plan a month of faceless videos. Show me the concepts before rendering.”

You can ask naturally; installed skills activate automatically when relevant. Idea-to-video needs no footage. When a chat cannot transfer your attachment, Clypmint returns a private upload page. Local agents include an upload helper for the file you choose.

## Included

| Package                            | Contents                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------- |
| `chatgpt/`                         | OpenAI submission package: five skills, supporting files, icons and MCP connection |
| `plugins/clypmint-codex/`          | Portable ChatGPT Work/Codex marketplace package                                    |
| `plugins/clypmint/`                | Claude-compatible plugin: skills and remote MCP connection                         |
| `.agents/plugins/marketplace.json` | OpenAI marketplace catalog                                                         |
| `.claude-plugin/marketplace.json`  | Claude marketplace catalog                                                         |

All packages include editing, step-by-step canvas editing, month-of-faceless-posts, podcast-to-Shorts and three-hook-ad workflows. The Claude plugin adds two: `copy-reference` (edit your footage the way a reference video is edited) and `post-trial-reels`. The editing skill is named `edit-video` on OpenAI and `clypmint-video-editing` on Claude. The plugin identity stays `clypmint` across hosts.

## Updates and troubleshooting

If you already made a personal ChatGPT custom app, you can add the bundled skills to that same installed plugin without creating a second connection. In its **More actions** menu, download the existing plugin ZIP. From this repository run:

```sh
node scripts/package-personal-chatgpt.mjs ~/Downloads/plugin.zip ./clypmint-personal-update.zip
```

Use **Upload new version** on that same plugin and choose the new ZIP. The helper preserves its existing identity and app binding, includes all five current skills, and leaves sign-in permissions unchanged. Confirm **Skills 5** and the package version in the plugin details, then refresh tools in **Manage** and start a new chat. A failed tool refresh is still a host error to resolve; the bundled skills do not create missing actions.

For Codex, run `codex plugin marketplace upgrade clypmint`, update the installed plugin through the desktop Plugins page and start a new chat. In Claude Code, run `/plugin marketplace update clypmint` and `/plugin update clypmint@clypmint`, then start a new session.

If your existing connection only exposes a few actions, use its **Refresh tools list** option and start a new chat. Look for `edit_video`, `create_video`, `get_project`, `apply_document` and `write_graphic` in the list; the posting tools appear only where posting is open on the account. Its identity-only account-linking tool is separate from `get_profile`, which reports account rights and usage. Tool refresh is separate from installing/updating the bundled skills. A missing tool is unavailable; do not assume a skill makes it callable.

## Account and publishing

Your connected Clypmint account's rights and credits apply. Creating or reviewing a video does not authorize posting it. Publishing requires your explicit approval, supported permissions and connected social accounts. A calendar draft, provider-confirmed schedule and published post are distinct states. Recurring creation requires a supported host scheduler; a written plan is not an active automation.

Credentials stay in the host's sign-in flow. The local upload helper accepts a short-lived Clypmint upload link as an explicit argument for the file the user selected. It never reads OAuth credentials, environment variables or saved account files. This temporary upload code is sent to Clypmint’s own service and is omitted from direct signed-storage uploads. Never commit access tokens, private upload links or signed media URLs. The integration files are MIT licensed; hosted service rights are separate.

[Setup and examples](https://clypmint.com/integrations) · [Privacy](https://clypmint.com/legal/privacy) · [Terms](https://clypmint.com/legal/terms) · [Support](mailto:parker@clypmint.com)

## Development and security

Run `node scripts/check-package.mjs` with Node 22 or newer to validate package parity without production access. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Use the Actions run URL, plugin version, host, and sanitized error details for support; never share OAuth tokens or private upload links. Repository checks do not measure hosted service uptime.
