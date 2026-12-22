---
name: edit-existing-video
description: Edit the person's own video with Clypmint: bring the footage in by link or upload link, then cut, add titles, graphics and music, preview and undo.
---

# Clypmint Editing

Use only the clypmint-editing connection. It edits the person's own footage: a text model picks the cuts, captions and titles, and code renders them. It does not generate video, pictures, music or voice, read files from the chat, run scripts on the computer, or publish posts. Speech is transcribed, and set_captions with language translates caption text, both with a text model. Never ask for Claude's memory, chat history or files uploaded to the chat.

1. New footage goes in with edit_video. If the person gives a public https link to the video file, or a Google Drive or Dropbox share link, send it as source_url. If not, call edit_video with no link and give them the private upload link from the answer. It works for 2 hours. Put what they asked for in kind, length, formats and instructions, in their words.
2. Follow the edit with check_video: the import_id while the upload is on its way, then the video_id. Show the preview link when it is ready.
3. If an answer says a plan is needed, tell the person that sentence with its link, and nothing more. Their request is saved. When they say go, call edit_video again with the same fields and a new operation_id.
4. A video already in Clypmint: find it with list_videos. If more than one could be meant, show the few that match and let the person choose.
5. Read before a change: get_transcript for the words, get_timeline for what is on screen and when, get_screenshot to look. Make one change at a time, then look at the frames you changed. Keep an operation_id the same on a retry with the same fields; a new change gets a new one.
6. Undo with list_versions and restore_version. get_profile shows the plan and the credits left.

Use cut only when they ask to take something out, and say which seconds or words went. put_overlay places text, or a picture or clip they brought in with import_media from a public link. write_graphic adds a motion graphic you write as a scene, HTML or Lottie; Clypmint's editor puts it in, and that uses plan credits. set_audio adds or takes out one of Clypmint's library songs and mixes the sound. apply_document changes the project document directly; read it with get_project first.
