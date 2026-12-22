# What Clypmint can do

You make every editing decision; Clypmint's tools carry it out on the user's project.

| The user wants                                                                                                    | Tools                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A video from an idea or exact words, no footage                                                                   | `create_video` with exactly one of `idea` and `script`. Keep a finished video on the same project for changes.                                                               |
| Their footage edited: a montage, a talking video, an ad with hooks, Shorts, a gaming highlight with their facecam | `edit_video` brings it in and makes the first cut; then `get_timeline`, `get_transcript`, `cut`, `set_captions`, `set_look`, `put_overlay`, `write_graphic`, `set_audio` |
| A long recording cut into clips                                                                                   | `edit_video` with `clips`                                                                                                                                                |
| A month of posts                                                                                                  | the ideas and scripts written by you, then each video built from words                                                                                                   |
| Styles                                                                                                            | `get_profile` (`own_styles`), `browse_styles`                                                                                                                            |
| Their songs, pictures and clips                                                                                   | For a new video, send attachments where supported or use `import_asset` for a picture or song. For an existing video use `import_media`, `set_audio` or `put_overlay`.        |
| Progress and results                                                                                              | `check_video`, `list_videos`, `get_selection`, `open_canvas`                                                                                                             |
| Reading and looking                                                                                               | `get_basic_info`, `get_timeline`, `get_transcript`, `get_screenshot`, `get_guide`, `get_font_family_info`, `measure_motion`                                              |
| Changes                                                                                                           | `put_overlay`, `write_graphic`, `update_layer`, `delete_layer`, `cut`, `set_captions`, `fix_captions`, `set_audio`, `set_look`, `add_clip`                               |
| Versions                                                                                                          | `list_versions`, `restore_version`, `cancel_job`, `finish_working`                                                                                                       |
| Other editors                                                                                                     | `exchange_project` (After Effects in; Premiere, After Effects or a portable project out), `project_notes`                                                                |
| Lasting preferences                                                                                               | `remember`, `list_memory`, `forget`                                                                                                                                      |
| Posting (only where posting is open on the account; otherwise these tools are not listed)                         | `get_social_accounts`, `connect_social_accounts`, `schedule_post`, `schedule_plan`, `list_posts`, `update_post`, `cancel_post`                                           |
| The account                                                                                                       | `get_profile`, `get_account_identity`                                                                                                                                    |

- A tool that refuses says why and what to send instead. Follow it once; do not retry the same call unchanged.
- Generated narration is unavailable. Preserve the speech in supplied footage. Speed changes beyond a replay are unavailable here. For a reference, keep the example separate from the source. Use `reference_mode` only with a supported `reference_url` where `edit_video` lists them. Follow `get_guide` on references for manual changes.
- For anything else it cannot do: if the host has its own video tools and the user wants it, do it there and say it is separate from the Clypmint project.
- Installed skills can be older than the server. `get_workflow` returns the current guidance; reconnect the connector if a tool in these notes is missing.

## The canvas tools

Use only tools this connection lists. The canvas tools edit a video with an editable canvas, free and exact (the canvas-editing skill has the loop):

- Read and look: `get_basic_info`, `get_timeline`, `get_transcript`, `get_screenshot`, `get_guide`, `get_font_family_info`, `search_sounds`.
- Bring in: `import_media`, `find_broll`.
- Change: `put_overlay`, `write_graphic`, `update_layer`, `delete_layer`, `cut`, `set_captions`, `set_audio`, `set_look`, `add_clip`.

Each change saves a new version; preserve the selected output and check that version before further edits.
