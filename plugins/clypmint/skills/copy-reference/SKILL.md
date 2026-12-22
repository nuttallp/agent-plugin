---
name: copy-reference
description: Edit someone's footage the way a reference video is edited, or make a motion graphic like one (any kind: talking head, podcast, motion graphics, montage, explainer, ad, 3D title). Read before "make mine look like this", "same style as", "edit it like this video".
---

# Copy a reference: their film, made the way the reference is

Copy the editor's decisions (what it cuts on, what fills the screen on each line, where the type sits, how it arrives, the colour, the sound), never its words, footage, music or logos. The reference's frames and its measured facts are the evidence: never build from a summary, yours or anyone's.

The tools: `edit_video`, `start_video`, `import_media`, `check_video`, `get_screenshot`, `get_project`, `apply_document`, `restore_version`, `find_broll`, `search_sounds`, `set_audio`, `set_look`, `get_guide`. Sound is `search_sounds` and `set_audio` (a song file: `import_media`, then `apply_document`); there is no other sound tool.

Aim for about 25 calls, 40 at most: one `get_project`; one whole-file `apply_document` per pass (all devices at once, not one per device); one `get_screenshot` per pass with the seconds you need in `at` (up to 6) or a filmstrip (`from`, `to`, `every`); one `find_broll` or `search_sounds` search per kind of picture or sound.

## 1. Bring both in

`edit_video` brings their footage in, with `formats` the reference's shape (16:9 or 9:16) unless the person names one, and `style_id` left out. With no footage of theirs, `start_video` at the reference's `shape` and length in `seconds`. Then `import_media` the reference (`url`, or `file` for one on this computer): it answers its `asset_id` (its path in the project) and a `clip_line`. `check_video` until the film is ready.

## 2. Take the reference apart

No tool here measures the reference file: its cuts, text with its seconds and nearest font, colours per shot, tempo, loudness and sound events come from its frames and its sound, read as below.

Then look at it. If you can open files yourself, pull its frames with your own tools (for example one every 0.5 s, then every frame around each change) and look at them; listen to it too. If not: `apply_document` its `clip_line` (from `import_media`) onto your timeline for its length, `get_screenshot` at its seconds, then `restore_version` to take it off.

Write one line a device: what it is, its numbers as fractions of the frame (cap height, where the type sits, how wide), when it fires (on a word, on a noun, on a speaker turn), and its rate a minute. Write what never happens too (no bottom captions, no fades, no zooms): breaking an absence costs as much as a missing device. Count the reference's rates: full-frame changes a minute (cuts plus pages), type events a minute, inserts (photos, cards, charts) a minute. Your film keeps those rates within 20%. The full-frame rate is the reference's cuts: the reference's cuts times your length over its length is your budget of cuts plus pages, counted on your plan before you build (a cut between two crops of the same camera is one, a page is one, a word added beside the speaker is not). Most of a talking reference stays on the speaker with type beside them: a page on every phrase is over budget.

## 3. Talking footage: start from the first cut

`edit_video` with `kind: "talking"`, `formats` the reference's shape, and `length` `{ max_seconds }` for the length you want. One call writes the cut: retakes and pauses out, every word timed in `<span class="w" data-t data-e>` inside `.cap` phrases. Its plan is `facts/short.json` (each shot's source range and who speaks); the faces are in `facts/faces.json` (`box` = x, y, width, height as fractions of the source, twice a second).

When the footage is as wide as the frame, the first cut shows the whole picture (`frame.layout` `fit`, with `object-fit:contain`: black bars if the shapes differ). Fill the frame instead: `object-fit:cover` on each shot. Several people side by side leave open wall between and above them: that is where type beside the speaker goes. To frame one speaker at a time, crop each shot yourself, only when the speaker's head stays at least a third of the frame height without going past 2x. The element's inline style is the only framing the render reads: `object-fit:cover;object-position:X% Y%;transform:scale(S);transform-origin:X% Y%`. For a crop of the source `cw` x `ch` pixels (the frame's shape) at left `L`, top `T`: `X = 100*L/(src_w-cw)`, `Y = 100*T/(src_h-ch)`, `S = (frame_w/cw) / max(frame_w/src_w, frame_h/src_h)`. Keep `S` at 2 or less, the whole head in, and the face on the side away from where the type goes.

## 4. Build the reference's devices

`get_project`, then `apply_document` with its `base_version` (a whole `index.html`, or `replace` with `from` the exact old text and `value` the new), and `get_screenshot` after each write. Every timed thing is an element with `class="clip"`, `data-start`, `data-duration`, `data-track-index`; paint order is `z-index`. In the first cut's composition, a clip that starts after 0 carries `visibility:hidden` in its inline style and the timeline script shows it at its start: give your own clips the same.

Build every device on your list once before you refine any of them: a device skipped for time costs more than any polish. Give every device on your list at least one moment in their film, at the reference's rate: a missing device costs as much as a wrong one. Where their words give a device no place, say so. Page and card colours are only the reference's own (a reference with white pages gets no black page).

Keep the page light: under 60 clips, one `<video>` per shot of their footage (no extra copies of the clip for effects), and draw a transition with a few elements, not hundreds. A heavy page can fail to export. Every element you write gets `position:absolute` with its own left and top (or `inset`) and a size: an element laid out by the page's flow can show in `get_screenshot` and be missing from the export.

Recipes, each checked on the live core:

- **Type beside the speaker** (instead of bottom captions): restyle `.cap`: `left` and `width` in the open side of each shot (set `left` per phrase when the speaker changes side), `top` at the speaker's eye to chin height, `text-align:left`, `text-shadow:none`, the reference's font and cap height (`font-size` is about 1.4x the cap height). Never over a face; never bottom centre.
- **Hard-set words** (each word appears whole on its spoken second; earlier words stay): add `.cap .w{opacity:0}` and, in the timeline script, set each word visible at its time instead of colouring it: `tl.set(w, { opacity: 1 }, parseFloat(w.dataset.t));`.
- **Words that arrive** (a fade from grey, a slide, a scale): the same, with a tween at `data-t` of the measured length and ease.
- **The placeholder bar**: a white `div.clip` one line high and one word wide where the next word lands, in the type beside the speaker on the footage (as the reference places it), from the previous word's `data-t` to the next word's.
- **A page or type card** (a hard cut to paper, white or black, one giant word with small words above and below): a full-frame `div.clip` with `z-index` above the footage, the measured background colour, the giant word at its measured cap height. It is a full-frame change: count it in the rate.
- **One accent colour** on the name or the turning word only; no per-word colour sweep unless the reference does it.
- **A picture through letters**: `find_broll` with `type: "image"` and a `query` (it answers each shot's `download_url`), then `import_media` with it as `url` saves the file in the project (its `asset_id` is its path). Use the file as a giant word's `background: url(media/...) center/cover; -webkit-background-clip: text; background-clip: text; color: transparent` (pick a dark, busy picture: a pale one washes out on paper).
- **A cut-out speaker** (build it whenever the reference has one: it is the device cold runs skip most): `set_look` with `cut_out_speaker: true`, saved alone (a job of minutes: `check_video`; on a new-engine film, `p_` id, it is a turn of Clypmint's own editor and is metered: `dry_run` first), and `captions_behind_head` for type behind them. A still cut-out portrait (a png of one person) is not made by these tools: mark it so on the checklist.
- **B-roll of what is said** (with one weighted word): `find_broll` with `type: "video"` and `query` the thing named, then `import_media` with its `download_url` as `url`, and its `clip_line` placed full frame over the footage for that phrase; the caption over it with the key word in bold.
- **A grow or match move** (a card grows into the next page): tween the card's `scale` (and `x`, `y`) up to full frame over the measured time, then cut to the page.
- **An evidence board** (on a plain page, two or three things that prove the line: a logo tile, a photo, a screenshot, one accent word; at least one of them a picture, never words alone): one `div.clip` page, each item an `img.clip` or `div.clip` hard-set on the word that names it. Pictures for the nouns in their words: `find_broll` with `type: "image"`, one search per noun.
- **A name as an icon or tile** (an app, a company, a product): a drawn tile with the name written on it. Never another brand's logo for that name (no Instagram icon for "ChatGPT"), and a real logo only when the person gave it to you.
- **An insert** (photo, screenshot, b-roll, a rounded thumbnail card with its title, a phone notification, an app icon): `find_broll` as above, or an `img` or `div` you position in the open side.
- **A chart that draws on**: an inline SVG `path` with its real labels; tween `strokeDashoffset` from its length to 0 over the measured time.
- **A title that builds word by word**: one `span.clip` per word at the measured gaps.
- **A punch-in or camera move**: tween the footage element's `scale` on the timeline (from its crop's `S`), at the measured size, length and ease.
- **End slate**: a full-frame `div.clip` on black, small tracked capitals centred, held the measured time; raise the root's `data-duration` to include it, and let it run to that end.
- **Hard cuts only**: no transition between clips. A reference that fades or wipes: tween the incoming element's `opacity` or `clip-path`.
- **Sound**: `search_sounds` (`query` "whoosh", "impact", "click"), then `set_audio` `sound_effects` with its `sound_id` and `at` on the moment the reference's event matches (a hit on each page, a tick on each word if the reference does it). Music only if the reference has music: `set_audio` `music` `{on: true, track, at}`. Place sounds one call at a time: each placement is a new version, and the next goes on the version it answers. Then `set_audio` with only `video_id` mixes the sound.

Anything else: HTML, CSS, SVG, GSAP or three.js draws it; `get_guide` `{topic: "library"}` lists ready blocks.

A green screen in their footage (a green phone screen, a green card) is a place for a picture, never left green: an `img.clip` or `div.clip` over its box for those seconds (look at its corners at the start and end of the shot; a screen that moves gets a tween of `x`, `y` between them), or cut those seconds to another shot. Check it on `get_screenshot` frames every 0.25 s across every shot where the screen shows: a fill that misses the screen for a moment leaves green in the export.

## 5. Check, then render once

**Three things that fail a film whatever else it does.**
- Type, cards, tiles and boxes never cover a face: on every `get_screenshot` frame, check each one against the faces (`facts/faces.json`, or your own eyes), including hair and chin; move the element to the open side, or make it smaller.
- A green screen is filled for every second it is on screen: find the first and the last second green shows (frames every 0.25 s from before the phone comes up to after it is down), and run the fill from the first to the last.
- The cut ends on a complete thought: never on an outtake, a false start or a direction ("wait", "I think", "let's go again"). Drop it from the cut if the first cut kept it.

**The device checklist comes first.** Before any render, write the table and show it to the person: one row per device from step 2, by name, and the second in their film where it appears (the second of the frame that shows it best). A row with no second is a device you have not built: build it now, before anything else. No render until every row has a second, except a device their words give no place for, marked so with the reason. After the render, look at the exported file at each row's second and mark the row seen or missing; a missing row is fixed and rendered again. The checklist is the answer you give the person.


`get_screenshot` at every change of page and every speaker. Before you render, check on your own frames: `index.html` holds only the composition (write nothing else into it: a stray line of text, a list or a note there is drawn on every frame), the four corners of the first frame and of a middle frame at full size, no type over a face, none clipped or overlapping, the first frame is not black, the last frame holds (the last clip runs to the root's `data-duration`: its `data-start` + `data-duration` equal the root's. In the first cut's composition the timeline hides every clip at its own end, so time past the last clip is black, not a hold), your rates within 20% of the reference's. `set_audio` with only `video_id` mixes it. `check_video` with `with_download: true` makes the file; call it again about once a minute until it gives the link. Then check the exported file itself, one frame per device (with your own tools, or `get_screenshot` is not enough): a device missing from the file is missing from the film. A second render only to fix something you saw.

## 6. Tell them

Say what matches and what does not, device by device, with the reason. Never say 1:1 unless the frames show it.
