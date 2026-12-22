---
name: post-trial-reels
description: Post Instagram trial reels through Clypmint: a Clypmint video or the user's own finished file, scheduled to their connected Instagram, shown first to people who do not follow them. Use when someone asks to post or test a reel as a trial.
---

A trial reel is an Instagram Reel shown only to people who do not follow the account. If it does well, Instagram can share it to followers (graduation `auto`), or the user shares it in the app (`manual`). It needs an Instagram Business or Creator account. Posting is external publication: get the user's yes on the caption and the time of every post before you schedule it.

## 1. The account

1. `get_social_accounts`. Find a ready `INSTAGRAM` account. With several, ask which one and pass its `connectionId`.
2. No Instagram: `connect_social_accounts`, give the user the link, and say it must be a Business or Creator account. Call `get_social_accounts` again once they are back.

## 2. The video

- A Clypmint video, as its file (this works for every Clypmint video): `check_video` until it is ready (about once a minute while it is made), then `check_video` with `with_download: true`. Send its `download_url` as `mediaUrl`.
- A Clypmint video, by id: `videoId` (check_video's `video_id`), `outputId` (its `output_id`) and `expectedEditId` (its `version_id`). If `schedule_post` refuses the id, send the file as `mediaUrl` instead.
- The user's own finished file (MP4 or MOV, up to 1 GB): `upload_for_post` with `bytes` (and `content_type: 'video/quicktime'` for a MOV). It returns `media_id`, `upload_url` (one hour) and a command. In Claude Code, run it with the file's path:

  ```
  curl -X PUT -H 'Content-Type: video/mp4' --upload-file ./reel.mp4 '<upload_url>'
  ```

  The Content-Type must be the one you asked for. Then use `mediaId: <media_id>`.
- A public https link to the file itself (not a page that shows it): `mediaUrl`.

Send exactly one: `mediaUrl`, `mediaId`, or `videoId` with `outputId` and `expectedEditId`.

## 3. Schedule

Show the caption and the time and wait for the user's yes. Then `schedule_post`:

```json
{
  "mediaId": "med_…",
  "platforms": ["INSTAGRAM"],
  "platformOptions": { "INSTAGRAM": { "trial": true, "graduation": "auto" } },
  "caption": "The caption they approved",
  "postAt": "2026-11-08T17:00:00-06:00",
  "timezone": "America/Chicago",
  "operationId": "trial-reel-2026-11-08-1"
}
```

- `graduation: 'manual'` when they want to share it to followers themselves.
- `postAt` at least two minutes from now, at most sixty days.
- A trial reel never shares to the feed: leave `shareToFeed` out.
- Keep the `operationId`: the same call again returns the same post, never a second one.

## 4. Confirm

`list_posts` shows it. Say what it says: `preparing` (still being set up), `awaiting_confirmation` (Instagram has not confirmed it yet, so it is not scheduled: say so, with its `error` if it has one), `scheduled`, `partial` (posted to some platforms, not all), `posted` with its link in `postUrls.INSTAGRAM`, or `failed` with the reason. Never say a reel is live before `list_posts` shows it posted. `update_post` changes the caption or time of a scheduled post; `cancel_post` stops it.

## Several reels

One `schedule_post` for each, at the times the user chose (for example a day apart), each with its own `operationId`. Confirm the whole list with `list_posts` at the end.

## If a step is refused

- `posting_needs_plan`: posting needs a Clypmint plan. Say so.
- An API key that cannot post: the user makes a new key in Studio settings.
- `media_not_found`: the file was not uploaded yet, or the upload link expired. Upload again.
- `videoId` refused: post the video's file instead (`check_video` with `with_download: true`, then `mediaUrl`).
- `platform_not_connected`: connect Instagram first.
