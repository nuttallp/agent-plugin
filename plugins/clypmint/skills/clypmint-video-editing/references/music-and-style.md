# Music and styles

## The user's song

- Use `edit_video` for their footage or `create_video` for a new video from words. When the tool lists `song`, attach their song in the same call. For an imported song, pass the key from `import_asset` as `music_staging_key`. Use one method for each song.
- No link and no attachment (a song attached in Claude, a file on their computer): `edit_video` with `song_upload: true`. The private upload link then takes the video and the song together. For a video already made, `import_media` with `file` brings in a song on this computer.
- For a new edit with a public song file, use `import_asset` with `url` where listed, then pass its key as `music_staging_key`. For an existing project, use `import_media` with `url`, then its `asset_id` in `set_audio`.
- A montage with a song plays only the song unless `camera_sound: "keep"`. A talking video keeps the speech and lays the song under it.
- Music but no song of their own ("add some calm background music"): one of Clypmint's own songs with `set_audio` `music.track` (`get_guide` topic `sound` lists them, calm and upbeat). Never fetch a stock song from elsewhere, and never put a house song where they gave you their own.

## Change the music

One `set_audio` call with `music`:

- Remove added music: `{"on": false}`. The camera sound and speech stay.
- Add or swap a song: `{"on": true, "asset_id": "<from import_media>"}`, or `"music_staging_key"` for a song attached in the chat (`import_asset`); one of Clypmint's own songs: `"track"`. `from` picks the song's start, `at` the film second it comes in, `gain_db` its level, `duck` lowers it under speech.
- Sound effects: `search_sounds` by meaning, then `set_audio` `sound_effects` with each `sound_id` and the second it lands (`align` onset, peak or end). `house_sounds` turns the style's own effects on or off.
- To mute the camera's own sound over chosen seconds: `set_audio` `camera_sound`.

These are exact edits, and they are free; `get_screenshot` and `check_video` show the new version.

## Styles

- `browse_styles` lists house styles and the user's saved styles (`own: true`, with `style_version`). Pass the one they name, or a saved style of theirs that fits (`get_profile` `own_styles`), as `style_id`; otherwise leave it out and Clypmint keeps their look.
- `get_profile` lists their own saved styles as `own_styles`, with no cards: read it before the first `edit_video`.
- `browse_styles` lists the styles: call it only when they ask to see or choose styles, or name one.
- `format` says what a style is for: `talking` (someone on camera), `faceless` (a video from words), `motion` (type and music).
- For a film from words, use `create_video` once and pass the selected `style_id` when applicable. Refine the existing project with `get_project` and `apply_document`. For type and placement, read `get_guide` topic `type-and-placement`.
- Show a style's preview when the user is choosing. Do not describe a style the catalog does not return.
