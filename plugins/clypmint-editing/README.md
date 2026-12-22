# Clypmint Editing

Directory edition for Clypmint. It connects to `https://clypmint.com/mcp/claude-editing` with OAuth and includes three local, reviewed skills. It edits your own footage: send a public link to the video, or use the private upload link it gives. A text model picks the cuts, captions and titles, and code renders them. Then you can change captions, text, graphics, sound and framing. Export renders the saved project. It does not generate video, pictures, music or voice, read files from Claude, post to social accounts or run anything on your computer. Speech is transcribed, and captions can be translated, both with a text model.

## Setup

In Claude Code:

```
/plugin marketplace add nuttallp/agent-plugin
/plugin install clypmint-editing@clypmint
```

Or install this directory in another compatible Claude plugin host, or add the endpoint as a custom connector where permitted. Sign in to your Clypmint account, then ask Claude to edit your video. Custom connection alone does not install packaged skills. Availability in this public repository does not mean Anthropic has approved or published a directory listing.

## Examples

- Edit my video with Clypmint: cut the pauses, add captions, and make it vertical and under a minute.
- In my new Clypmint video, spell the brand name as Clypmint in the captions, then show me a frame.
- Add the title "Open today" to the first 3 seconds of my latest Clypmint video, then show me that frame.
- Make my latest Clypmint video square with nothing cut off, then give me a download link.

## Data and limits

The server receives the footage you send by link or upload link, the video IDs and what you ask for, and returns your own project data. It does not receive Claude chat history, memories or files uploaded to the chat. Project data follows the normal Clypmint retention policy. Disconnect the connector to end access; delete project data in Clypmint under the privacy policy. Editing needs a Clypmint plan, and edits use its credits. No payment or purchase tool is provided.

Support: parker@clypmint.com. Privacy: https://clypmint.com/legal/privacy. Terms: https://clypmint.com/legal/terms.
