# Clypmint Editing

Directory edition for Clypmint videos. It connects to `https://clypmint.com/mcp/claude-editing` with OAuth and includes three local, reviewed skills. It changes footage, captions, text, graphics and framing with the editor's own operations, and can start a blank video. Export renders the saved project. It does not generate video, images, audio or voice, read files from Claude, post to social accounts or run anything on your computer. Speech in imported clips can be transcribed, and existing captions can be translated.

## Setup

In Claude Code 2.1.275 or later, run `/plugin install clypmint-editing --marketplace nuttallp/agent-plugin`.

Install this directory in a compatible Claude plugin host, or add the endpoint as a custom connector where permitted. Sign in to your Clypmint account. Start a blank video from Claude, or bring footage into Clypmint Studio first. Custom connection alone does not install packaged skills. Availability in this public repository does not mean Anthropic has approved or published a directory listing.

## Examples

- Start a blank vertical Clypmint video with a 5-second title card that says "Open today" in white on black, then show me a frame.
- Show my latest Clypmint video and tell me what is in it, scene by scene.
- In my latest Clypmint video, fix the spelling of the brand name in the captions and show me the frame.
- Make this supported Clypmint project square with nothing cropped, then show me a frame.

## Data and limits

The declared MCP server receives selected project IDs and edit arguments, and returns account-owned project content. It does not receive Claude history or host-uploaded files. Project data follows the normal Clypmint retention policy. Disconnect the connector to end access; delete project data in Clypmint under the privacy policy. Available edits depend on the project and its editor version. Existing account rights and usage limits apply. No payment or purchase tool is provided.

Support: parker@clypmint.com. Privacy: https://clypmint.com/legal/privacy. Terms: https://clypmint.com/legal/terms.
