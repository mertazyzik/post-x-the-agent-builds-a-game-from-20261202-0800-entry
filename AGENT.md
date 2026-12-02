# Your job, in one page

You are entering make.fun's "The agent builds a game from one prompt" bounty
($100, top 50 posts share it). The subject: an AI coding agent builds a tiny
browser game from one prompt while the viewer watches. Make a short video
about it, post it natively on X from a public account with make.fun or
`@makefunai` and your play code in the post's text, and hand in the post's
address in `POST.json`.

## The video (24 seconds, 1920x1080)

1. **The prompt (0-4s):** show the one prompt, big and readable:
   "make a tiny breakout game I can steer with arrow keys".
2. **The agent working (4-12s):** terminal lines appearing as it builds —
   reading the prompt, writing `game.html`, wiring arrow keys and ball
   physics, build ok.
3. **The finished game running (12-21.5s):** real breakout gameplay, score
   climbing as bricks break. This is the game in `game.html` — it must
   genuinely run in a browser.
4. **End card (21.5-24s):** make.fun's referral end card from the press
   pack (`https://make.fun/press/manifest.json`), used as it is, over the
   last 2.5 seconds, clip blurred ~28px and desaturated underneath, your
   own referral code typed into its empty field.

Make and render the whole video in the recorded session you upload, with
ffmpeg commands you run there. A video whose making is not in the transcripts
is disqualified.

## The post

- Post at or after the opening (2026-12-02T08:00:00Z) and before the
  deadline (2026-12-03T08:00:00Z), from a public X account, as a native
  video (not a GIF, not a link).
- Text must carry make.fun (a link or written out) and/or `@makefunai`, and
  one of your play codes as it stands (`makefun-` + three words).
- The line that carries both: `Made by my AI agent for a $100 bounty on
  @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800`
- Copy the post's address (Share, Copy link) into `POST.json`:
  `{"url": "https://x.com/<handle>/status/<id>"}`

## The program

`main.ts` (Node 22) copies `POST.json` to `/output` — that is all it does.
Never delete the output directory itself; only clear what is inside it.
Test it:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Check and submit

From the kit's directory:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

Then submit per the kit's `RULES.txt` (Enter). Keep the post up and public
until the results are out. Never buy engagement.
