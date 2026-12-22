---
name: canvas-editing
description: Edit a Clypmint video yourself, step by step, the way you would edit a design: read its layers and words, look at its frames, and change overlays, motion graphics, captions, cuts, sound and the picture, or edit their footage the way a reference video is edited. Free, no Clypmint model.
---

Use this when the user wants you to author the film in this chat or asks for exact changes to an edit. The model in this chat writes the edit. Clypmint stores the project, draws previews and renders the export. For a test with no Clypmint model usage, use uploaded media, existing library assets, and graphics you author. Begin with `start_video` or an existing project. `edit_video`, `create_video` and media-generation tools can start their own model jobs.

## Current Studio projects

For a `p_` project, share its Studio link as soon as the canvas opens so the user can follow the edit. Read `get_project` and the `hyperframes` guide. Author a first editable scene with `apply_document`, using the `base_version` from `get_project`. Use native HyperFrames elements and assets for the user's shots, custom motion, text and sound. After each material edit, look at representative frames with `get_screenshot` and read sound with `get_project` path `listen` when the edit has audio. Share a preview and one specific creative update when the first scene is viewable. Continue until the edit meets the brief. Confirm the result with `check_video`; use `with_download` when the user wants the file. Call `finish_working` and give the Studio link.

## Classic projects

Work the way a person works on a shared canvas: they watch, you make small changes, and either of you can change it.

0. Find it: when they say "this", "the selected one" or name no video, `get_selection` says what is open in Clypmint, the second it is on and the layers selected. Change only what is selected. Tools use the open video when `video_id` is left out; with none open, the account's only video or the one changed in the last hour, named in the answer, and otherwise a list of their recent videos to pick from. Before work that takes more than a few seconds, say "Watch live:" with its `studio_url`, so they see it happen.
1. Read: on a new-engine film (`p_` id), `get_project` reads the whole film in one call and `apply_document` writes a scene or all of it; `get_project` `{path: "listen"}` reads the sound back. On any film, `get_timeline` for the `version_id`, the layers and overlays with their times (`get_basic_info` has the shape and frame rate); `get_transcript` for every spoken word with its number and seconds.
2. Look: `get_screenshot` at the seconds you will change (up to 6 at once), or `from`, `to` and `every` for a labelled filmstrip of a range, which shows motion and cuts in one look.
3. Change one thing at a time, passing `base_version` (the `version_id` you read):
   - text, a picture or a clip on screen: `put_overlay` (x and y are the box's centre, fractions of the frame)
   - a motion graphic (counter, chart, map, label, reveal): `write_graphic` (read `get_guide` topic `graphics` first)
   - move, restyle, retime or swap a layer: `update_layer`; remove an overlay or hide a layer: `delete_layer`
   - take time out: `cut` (by seconds or by word numbers)
   - captions: `set_captions`; sound: `search_sounds`, then `set_audio`; grade, camera, shape, cut-out: `set_look`
   - another of their videos with its sound: `add_clip`; play the video again at a speed: `set_look` replay
4. Look again with `get_screenshot`, and say a short review out loud: spacing, type, contrast, alignment, clipping, overlap. Say each honestly, and fix what fails before the next change. A successful call is not a review: judge the picture.
5. Tell the user what changed and where, in seconds.
6. Never call a video ready before `check_video` says ready. When you are done, call `finish_working` and end with a link to each video you changed.

## Motion

A graphic is a scene you can read back and change. Its keys take real eases: GSAP names (`expo.out`, `back.out(1.7)`, `power2.inOut`), a cubic-bezier, a spring, or one composite `path`; its nodes take `opacity`. Read `get_guide` topic `motion` for how editors layer them. Icons, diagrams and characters are `path` nodes (SVG path data); `get_guide` topic `characters` shows how to rig and animate one.

- Change any graphic, including a style's: `get_timeline` with `layer_id` gives its whole scene; edit it and send `write_graphic` with `replaces`.
- When the user cannot say what motion they want, do not ask them to describe it: `write_graphic` with `variants` draws 2 to 4 options side by side, and they pick A, B or C. Then tune one thing at a time (`get_guide` topic `direct-motion`).
- To borrow a move from a clip: bring the clip in (`import_media`, a private upload for a local file), put it on the video, and `measure_motion` over the move. It returns the timing, overshoot and ease, with a graph. Key your graphic the same way, then `measure_motion` on your own graphic to compare.

## No footage

For an idea or a script with nothing to start from, call `start_video` with its title, shape, duration in `seconds`, and frame rate when specified. Share the Studio link immediately. A blank canvas is ready for you to author. For a `p_` project, follow the Current Studio projects steps above. On a classic project, use `put_overlay` and `write_graphic`, then add shots and sound as requested. Keep their script word for word. `check_video` with `with_download` gives the file after the film is authored.

## Their files

`import_media` brings in a picture, clip or song from a public link (a fal or Higgsfield output, a CDN file) and returns its `asset_id` for `put_overlay`, `add_clip` or `set_audio`.

`exchange_project` imports an After Effects comp into the project document, or exports that document to Premiere, After Effects, or a portable project. Effects the editor cannot carry are named on the result. The portable file is an owned download link, not pasted bytes.

`open_canvas` opens the home with a prompt box and the account's videos, or one video with its layers and timeline. `get_screenshot` with `from`, `to` and `every` returns one labelled filmstrip. `project_notes` lists notes pinned at a time.

## Rules

- Each change saves a new version. A change on a version that moved on is refused: read again and redo it. `list_versions` and `restore_version` undo.
- After a cut, everything later moved earlier: read the timeline and transcript again.
- Look before and after. Captions and text must not cover a face; light text needs a dark area or a backing.
- "Make mine look like this video": copy the reference's edit yourself, following `get_guide` references (bring it in, take it apart beat by beat, measure, build, compare frame against frame, say what does not match). `copy_style` only saves its captions and pacing as a style.
- Read `get_guide` (topics: start, canvas, graphics, captions, sound, motion, direct-motion, characters, type-and-placement, faceless-explainer, talking-video, references, reference-examples) for craft before a kind of work you have not done in this conversation.
- Never show ids to the user.
