---
name: ad-with-three-hooks
description: Edit real footage into a Clypmint ad with three opening hooks and the shapes it needs, then change the one the user picks.
---

"Make an ad with three hooks": call `edit_video` with `purpose: "ad"` (three hooks by default; `hooks` 1-3 to choose) in your first reply. It brings the footage in and makes the first cut and its hooks (it uses credits; `dry_run: true` prices it). Put their shapes in `formats` (the main one first), a length in `length`, a style they named in `style_id`, the speaker's name in `speaker_name`, and only the rest of what they said (the offer, the call to action) in `instructions`, in their words.

Attach the footage in ChatGPT; elsewhere give the user the private upload link from the answer.

`check_video` lists the main cut and each hook as outputs; call it about once a minute and never call the ad ready before it says ready. Check that all requested hooks and shapes are present and playable; report missing outputs instead of calling the ad complete. Show them.

Change the hook they pick yourself, with that hook's `output_id`: read it (`get_timeline`, `get_transcript`), look (`get_screenshot`), then `cut` to tighten it, `put_overlay` or `write_graphic` for the offer and the call to action on screen, `set_captions` for the captions, `set_audio` for the music and sounds, `fix_captions` for a misspelled name. Look again after each change, and `check_video` before you call it ready. Making an ad never authorizes running or posting it.
