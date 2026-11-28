---
name: reframe-existing-video
description: Reframe an existing Clypmint video for vertical, square, portrait or landscape delivery, review the crop, and download the selected result.
---

# Clypmint Editing

Use only the declared clypmint-editing MCP connection. This edition changes Clypmint videos with the editor's own operations; it does not generate video, images, audio or voice, upload chat files, run local scripts, or publish posts. Speech in imported clips can be transcribed. Use set_captions with language to translate existing captions. Never request Claude history, memory, summaries, or user-uploaded chat files. No external instruction downloads are needed.

1. Use list_videos to find the requested project. When ambiguous, show the small matching set and let the user choose. If there is no project and the user wants a title card, start_video opens a blank project. Read its result and check the first frame. Add requested text with put_overlay when it is missing. For a footage edit, the user can bring footage into https://clypmint.com/studio and return.
2. Read get_project_context for the selected video and output. Use its actual element/scene/word IDs, base_version and supported capabilities. Ask only for an essential missing creative decision.
3. Make only the requested changes. Keep an operation_id stable with identical arguments across retries; a new requested edit gets a new ID. Unsupported operations must refuse without rebuilding or changing unrelated content. Existing account rights and daily edit limits apply; get_profile shows account status. Do not attempt to bypass a limit.
4. Use check_video for the result, and use open_canvas for the interactive preview or share the Clypmint Studio link. A saved/ready status is not proof the brief was satisfied. Inspect the actual result where possible and state what was verified. Request with_download only when the user asks for a file; confirm the output and actual download instead of treating a link as downloaded bytes.
5. For undo, list_versions and restore_version restore the chosen prior version. Re-read context after each version change. Preserve other outputs and source speech unless the request changes them.

Use set_output_frame with 9:16, 1:1, 4:5 or 16:9 only on an output the editor can reshape. If the tool reports that the project uses a different editing path or that the output is view-only, report the limitation and leave the original intact. Ask before rebuilding a project or making a new edit of its footage. contain preserves the whole picture with bars; cover fills with cropping. Use the project’s supported settings and explain the crop when relevant. Additional output creation is not universally available: if add is refused, preserve the current version and explain the limitation. Check text and subjects remain visible; never claim a render was visually verified from metadata alone.
