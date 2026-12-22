---
name: month-of-faceless-posts
description: Plan a month of faceless videos for a product or topic, review the scripts, make an approved sample and batch, and return the videos for review.
---

"Make me a month of faceless posts for my app": if you do not know what the app does and who it is for, ask that one question; otherwise write the plan straight away. For each day: the idea, the exact on-screen script (short beats a viewer can read), the post's caption and the date. Show it as a plan; it makes nothing yet. Change ideas when they ask. If the user requested only planning, stop at the plan.

When they approve making the videos, make one sample first. Use `create_video` once with the exact `script` and omit `seconds`. Generated narration is unavailable. If essential, agree on a captioned version before proceeding. Keep the same `video_id` and follow its state. If stopped, wait. When `check_video` says ready, inspect the result with `get_screenshot`. Make any corrections to that same project, show the sample and confirm its look before making the rest unless already approved.

Make the others the same way, one at a time, in the sample's look. Track every `video_id` against its day, report partial failures, and never remake one that is already made. A narrated voice is not something these tools add yet: say so if they ask for one, and keep the words on screen.

Check the tools this connection lists before offering scheduling. If `schedule_plan` and `schedule_post` are absent, return the playable videos and requested downloads, and explain that automatic posting is unavailable. Never call a missing tool or claim that a written calendar is scheduled. Where they are listed: `schedule_plan` with `approve: false` shows the schedule; call it with `approve: true` only after the user explicitly authorizes the posts, with destinations, timezone and platform settings confirmed. A video `schedule_plan` says it cannot find, post on its own with `schedule_post`: its file from `check_video` with `with_download: true`, sent as `mediaUrl`. Distinguish a provider-confirmed schedule from an actual published post.
