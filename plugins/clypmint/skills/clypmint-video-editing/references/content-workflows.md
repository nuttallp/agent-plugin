# Posting and monthly plans

Posting is open account by account. When `schedule_post` or `schedule_plan` is not in your tool list, posting is not open on this
account: make the videos, offer the downloads, and say posting is not open yet. Never promise a post.

## A month of posts

1. If you do not know what their product is and who it is for, ask that one question. Otherwise start.
2. Write the plan yourself: for each day, the idea, the exact on-screen script, the caption and the date. Show it as a plan; it makes nothing yet. Change it when they ask.
3. With approval to make a video, use `create_video` once with the first approved `script`. Keep the sample's `video_id`. If the editor stops, follow its instructions and wait. Check the sample with `check_video`, show the actual result when ready and confirm the look before making the rest.
4. Make the others the same way, one video at a time, keeping each `video_id` against its day. Say the real counts: made, ready, failed. Never hide failures behind a total, and never remake one that worked.
5. Where posting is open: `schedule_plan` with `approve: false` shows the schedule and changes nothing. Only after the user says yes to the posts, with their accounts connected (`get_social_accounts`, `connect_social_accounts`), call it again with `approve: true`. A video it says it cannot find, post on its own with `schedule_post` and its file as `mediaUrl` (below).

## Posting a video already made

- Making a video never authorizes posting it.
- One video: `schedule_post` with the caption, platforms, time, IANA timezone and one source. The source that works for every Clypmint video is its file: `check_video` with `with_download: true`, then its `download_url` as `mediaUrl`. A video can also go by id: `videoId`, `outputId` and `expectedEditId` (check_video's `video_id`, `output_id` and `version_id`); if `schedule_post` refuses the id, send the file. Choose the account the user named from `get_social_accounts`; never guess.
- `list_posts` shows the calendar; `update_post` and `cancel_post` change one post. Pending, scheduled, partly posted, failed and posted are different states; never post again to a place that already worked.

## A recurring task

A daily video needs a host scheduler the user approves, a saved brief, a cap on videos per run and a posting rule. Keep each item's IDs and `operation_id` so a retry resumes instead of making a second video. A written plan is not a running automation; say which one you made.

## Instagram trial reels and the user's own file

- A trial reel is Instagram Reels only, from a Business or Creator account. Instagram shows it only to people who do not follow the account.
- `schedule_post` with `platforms: ['INSTAGRAM']` and `platformOptions.INSTAGRAM {trial: true, graduation: 'auto'}`: Instagram shares it to followers if it does well. `graduation: 'manual'` when the user wants to share it themselves in the app. A trial reel never shares to the feed.
- A Clypmint video: its file as `mediaUrl` (`check_video` with `with_download: true`), or by id as above. Their own finished file: `upload_for_post`, then send the file with the curl command it returns, then `mediaId`; or a public https link to the file as `mediaUrl`.
- Several reels: one `schedule_post` each, at the times the user chose, each with its own `operationId`.
- It is external publication: get the user's yes on the caption and the time before each post, then `list_posts` to confirm it is scheduled.
