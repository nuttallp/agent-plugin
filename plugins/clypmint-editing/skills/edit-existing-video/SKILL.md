---
name: edit-existing-video
description: "Edit an existing Clypmint project: make exact cuts, text, graphic layout and framing changes, then preview or undo the selected output."
---

# Clypmint Editing

Use only the declared clypmint-editing MCP connection. This edition changes Clypmint videos with the editor's own operations; it does not generate video, images, audio or voice, upload chat files, run local scripts, or publish posts. Speech in imported clips can be transcribed. Use set_captions with language to translate existing captions. Never request Claude history, memory, summaries, or user-uploaded chat files. No external instruction downloads are needed.

1. Use list_videos to find the requested project. When ambiguous, show the small matching set and let the user choose. If there is no project and the user wants a title card, start_video opens a blank project. Read its result and check the first frame. Add requested text with put_overlay when it is missing. For a footage edit, the user can bring footage into https://clypmint.com/studio and return.
2. Read get_project_context for the selected video and output. Use its actual element/scene/word IDs, base_version and supported capabilities. Ask only for an essential missing creative decision.
3. Make only the requested changes. Keep an operation_id stable with identical arguments across retries; a new requested edit gets a new ID. Unsupported operations must refuse without rebuilding or changing unrelated content. Existing account rights and daily edit limits apply; get_profile shows account status. Do not attempt to bypass a limit.
4. Use check_video for the result, and use open_canvas for the interactive preview or share the Clypmint Studio link. A saved/ready status is not proof the brief was satisfied. Inspect the actual result where possible and state what was verified. Request with_download only when the user asks for a file; confirm the output and actual download instead of treating a link as downloaded bytes.
5. For undo, list_versions and restore_version restore the chosen prior version. Re-read context after each version change. Preserve other outputs and source speech unless the request changes them.

Read get_basic_info, get_timeline and get_transcript, and look with get_screenshot before and after a change. Use cut only for requested footage removal, explaining the selected seconds or words. delete_layer removes a graphic or overlay while preserving speech; update_layer changes its timing, place or content. put_overlay uses existing project assets or user-approved text, never a new synthetic image. write_graphic draws a graphic you author, as a scene, Lottie or one HTML scene. Do not remove footage when the request is only to hide an overlay.
