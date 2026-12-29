<a href="https://kinetune.com/developers/cli?utm_source=github&utm_medium=readme&utm_campaign=cli"><img src="https://kinetune.com/og/developers.jpg" alt="Kinetune CLI: every video, from your code" width="100%"></a>

<h1 align="center">Kinetune CLI</h1>

<p align="center">
<b>Music videos, lyric videos, Spotify Canvas loops, cover art and AI songs, from your terminal.</b>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@kinetune/cli"><img src="https://img.shields.io/npm/v/@kinetune/cli?color=f2cf2e&labelColor=16161d&logo=npm" alt="npm"></a>
<a href="https://www.npmjs.com/package/@kinetune/cli"><img src="https://img.shields.io/npm/dm/@kinetune/cli?color=f2cf2e&labelColor=16161d" alt="npm downloads"></a>
<img src="https://img.shields.io/badge/node-20%2B-f2cf2e?labelColor=16161d&logo=nodedotjs" alt="Node 20+">
<a href="https://github.com/kinetune/cli/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-f2cf2e?labelColor=16161d" alt="License: MIT"></a>
<a href="https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=cli"><img src="https://img.shields.io/badge/Try_Kinetune-free-f2cf2e?labelColor=16161d" alt="Try Kinetune"></a>
</p>

<p align="center">
<a href="#quick-start">Quick start</a> ·
<a href="#command-map">Commands</a> ·
<a href="#music-videos">Music videos</a> ·
<a href="#for-agents-and-scripts">Agents &amp; scripts</a> ·
<a href="https://kinetune.com/developers/cli?utm_source=github&utm_medium=readme&utm_campaign=cli">Full docs</a>
</p>

Every command prints JSON when piped, so the CLI fits scripts, CI and local AI agents (Claude Code, Codex, Cursor) as well as people. Every paid command quotes the exact credits first and waits for your yes.

> [!TIP]
> **New in 7.3.2:** `--help` says which command to use instead when two look alike, and what each one costs or deletes.
>
> **New in 7.3.0:** lyrics on a music video: add `"lyrics":{"style":"neon"}` to its edit (`kinetune videos get-edit`, `videos edit`). The words follow the song and never cover a face.
>
> **New in 7.2.0:** five more visual styles: `--style felt`, `collage`, `epic-fantasy`, `miniature` or `3d-animation`, on AI music videos and Motion videos.
>
> **New in 7.1.0:** make a music video like one you love: `kinetune references study --url LINK`, then `--reference '{"id":"mvref_…"}'` on its ideas, storyboard, quote and video. `--fast-cuts` swaps places on the song's beat.
>
> **7.0.0:** `kinetune videos cancel` is gone: once ordered, a video is made to its end. One that can't be made fails by itself and gives its credits back. Every step that asks the AI has its price: `casting propose` (`casting quote`), `characters start` (`credits.character_read` in `kinetune options`), `songs rewrite-brief` (`brief.rewrite_credits` in `songs get`) and `videos revise` (`rewrite_credits` in `videos revision-prices`) take `--credits N`; without it, they say the price and stop.
>
> **New in 6.8.0:** extend a delivered music video into the rest of its song: `--extends VIDEO_ID --side after` (or `before`) on `plans write-ideas`, `plan music-video`, `quote music-video` and `create music-video`. Its look, people, model and format are kept; join the parts with `videos merge`.
>
> **6.7.0:** `kinetune videos merge --video-ids ID,ID` joins two or more delivered music videos of one song as one project to edit (`kinetune videos get-edit PROJECT_ID`, `videos edit`), then made like any edited video.
>
> **New in 6.6.0:** `kinetune artists link ARTIST_ID --catalog-artist-id … --catalog-confirmed --rename-to-catalog-name` connects a profile under another name and renames the artist to it (left out: a different name is refused).
>
> **6.5.0:** edit a delivered music video by hand, free: `kinetune videos get-edit` and `videos edit`, then `--edit` on its quote and order makes the new version. Lyric videos can hold the picture still (`--display '{"motion":false}'`), and show a headline only when you pick one. Motion videos can end on a release card (`outro` in the brief).
>
> **6.4.0:** `kinetune clips generate --folder-id FOLDER_ID` makes AI clips into the folder you choose (left out: your AI folder).
>
> **Also new:** Free plan videos carry a small Kinetune mark (`marked`); with a plan, `kinetune videos unmark VIDEO_ID` removes it, free. a song with no vocals makes a **Visualizer** (its cover and motion, no lyrics). Lyric videos take **Colours** apart from their lyric style (`--look '{"colours":"cover"}'`). A video can leave out its clips or its song (`--display '{"clips":false}'`, `'{"song":false}'`). And when the analysis missed a song's vocals, `kinetune songs transcribe SONG_ID --vocals` finds the words.

## What you can make

| | What you get | Start with |
|---|---|---|
| 🎬 | **AI music videos**: the artist performs the song, lip-synced, from 15 seconds to 10 minutes (MiniMax H3 Max, Seedance) | `kinetune plan music-video` |
| 🎤 | **Lyric videos**: words timed to the vocal in 63 lyric styles, over clips cut on the beat or a visualizer, in 9:16, 16:9 and 1:1 | `kinetune create lyric-video` |
| 🔁 | **Spotify Canvas**: 3 to 8 second loops from clips, the cover, a visualizer or a picture made for the song | `kinetune create canvas` |
| 🖼️ | **Cover art** made from what the song is about | `kinetune covers make` |
| 🎹 | **Songs made with AI**: lyrics written for you or your own, Mureka, Lyria, Eleven Music or MiniMax, even in the artist's own voice | `kinetune songs make` |
| 🌐 | **Artist pages** at `kinetune.com/@you`, with their links and stats | `kinetune artists page claim` |
| 📥 | **Song import**: released songs from the catalog, or a folder of masters | `kinetune songs import` |

## Quick start

**1. Sign in** (Node 20+)

```bash
npx @kinetune/cli auth login                    # sign in through the browser
```

**2. Add a song**

```bash
npx @kinetune/cli songs create --audio ./midnight-drive.wav
```

**3. Make a video**

```bash
npx @kinetune/cli create lyric-video --song-id SONG_ID   # shows the exact credits, asks, then makes it
```

## Install

```bash
npm install -g @kinetune/cli   # Node 20+; the command is `kinetune`
npx @kinetune/cli --help         # or run it without installing
```

Open source (MIT). Each npm release is built and published from [this repo](https://github.com/kinetune/cli) by GitHub Actions, with a [provenance statement](https://docs.npmjs.com/generating-provenance-statements). The commands are generated from the same operation list as the [REST API](https://kinetune.com/developers/rest?utm_source=github&utm_medium=readme&utm_campaign=cli), the [MCP server](https://kinetune.com/developers/mcp?utm_source=github&utm_medium=readme&utm_campaign=cli) and the [n8n node](https://github.com/kinetune/n8n-nodes-kinetune), so they always match.

## Sign in

```bash
kinetune auth login                          # opens the browser: sign in, pick the workspace, approve
kinetune auth login --api-key kt_live_KEY    # or store a workspace API key
kinetune auth status                         # the workspace, its plan and credits
```

- **Workspace and plan.** A new account sets up its workspace in the browser first: an artist's (one artist) or a label's (a roster), and a plan. Uploading and making videos need an active plan; without one they answer `plan_required`. A label or creator workspace holds as many artists (projects) as its plan does (`kinetune account`: `limits.artists`): `artists create` past that answers `plan_required` too, naming the plan that holds more.
- **Free plan videos** carry a small Kinetune mark (`marked` on the video and each output). Any plan removes it: `kinetune videos unmark VIDEO_ID` makes it again without the mark, free, once per video.
- **Storage.** Each plan has storage (`kinetune account` shows `storage`). An upload or video that wouldn't fit answers `storage_full`: delete videos or archive songs you no longer need, or move up a plan.
- **CI.** Set `KINETUNE_API_KEY` instead; it wins over the stored sign-in.
- **Where credentials live.** `~/.config/kinetune/config.json` (mode 600). `KINETUNE_CONFIG_DIR` keeps them in another folder, a separate set of sign-ins.

<details>
<summary><b>Several workspaces</b></summary>

<br>

A sign-in acts for the workspace you picked (an "organization" in commands and fields). Sign in to each workspace you work in: the CLI keeps every sign-in, the last one is the default, and any command takes `--organization` (an id or name; or `KINETUNE_ORGANIZATION` for a shell) to act for another.

```bash
kinetune organizations list                                      # yours, with type and role; "current" is the one you act for
kinetune organizations create --name "Night Shift Records" --type label
kinetune organizations update --type label                       # switch this one (an artist workspace holds one artist)
kinetune auth login --organization ORG_ID                        # add a workspace (the consent screen preselects it)
kinetune auth list                                               # the workspaces you are signed in to
kinetune songs list --organization ORG_ID                        # act for one of them
kinetune auth logout --organization ORG_ID                       # forget one (plain logout forgets all)
```

</details>

## Command map

| Area | Commands |
|---|---|
| **Account** | `auth login` · `auth status` · `auth list` · `auth logout` · `account` · `options` · `organizations list/create/update` · `referrals get/claim` |
| **Artists** | `artists create/list/get/rename/archive` · `artists find/link` · `artists image set/remove` · `artists set-voice` |
| **Songs** | `songs create/list/get/rename/archive` · `songs set-lyrics/clear-lyrics` · `songs edit-brief/rewrite-brief` · `songs set-cover` · `songs transcribe` · `songs download` |
| **Song import** | `songs released` · `songs import` · `songs imports` · `songs import-audio` |
| **AI songs** | `songs write-lyrics` · `songs quote-new` · `songs make` · `songs creation` |
| **Lyric videos & Canvas** | `songs draft` · `quote lyric-video` · `create lyric-video` · `create canvas` · `clips browse/similar` · `clip-folders list/import` · `stock search` |
| **Music videos** | `characters start/draw/keep` · `characters face-check start` · `kit add/describe/angles/update/delete` · `plans ideas/write-ideas/get-ideas/delete-idea` · `plan music-video` · `plans list/get/storyboard/pictures/draw-pictures/drop-angle/swap-place/versions/delete-version` · `quote music-video` · `create music-video` · `videos revision-prices/revise` · `videos get-edit/edit` |
| **Motion videos** | `motion list/ideas/get/score/revise-shot/edit/delete-idea/preview` · `quote motion-video` · `create motion-video` (`--plan-id`, or `--brief` to have it made in one go; `--brief '{"idea":{"plan_id":"PLAN_ID","index":2}}'` makes an idea already written) |
| **Cover art** | `covers quote/make/get/redraw/list/use/delete` |
| **Videos** | `videos wait/download/get/share/unshare/unmark` · `concepts list/get/delete` |
| **Artist pages** | `artists page check/claim/update/preview/publish/unpublish/stats` · `artists profiles list/add/update/order/remove/discover` |
| **Community** | `ideas list/vote/unvote/follow/unfollow/suggest` |
| **For agents** | `schema <command>` · `openapi` |

Run `kinetune <command> --help` for every flag.

## Make a video

```bash
kinetune artists create --name "Nova Lane"
kinetune songs create --artist-id ARTIST_ID --title "Midnight Drive" --audio ./midnight-drive.wav --cover-art ./cover.jpg
kinetune songs get SONG_ID                # wait for analysis.status "ready"
kinetune create canvas --song-id SONG_ID  # quotes first, shows the credits and asks
kinetune videos wait VIDEO_ID             # its progress, or why it waits (its place in line, or busy machines)
kinetune videos download VIDEO_ID
```

- `--cover-art` is optional: leave it out and add one later with `songs set-cover`.
- In an artist workspace, `--artist-id` can be left out: its songs are its artist's.
- A Canvas takes `--picture '{"kind":"clips","sources":{"moods":["euphoria"],"folders":[]}}'` (or `cover`, `visualizer`, `generate`), `--loop drift|rebound|cuts`, `--seconds 3–8` and `--atmosphere dust`.

> [!IMPORTANT]
> `kinetune create …` never spends credits without asking. In scripts, pass `--yes`, or `--max-credits N` to refuse anything pricier.

### A lyric video's style and picture

```bash
kinetune songs draft SONG_ID                                 # the lyric style and clips Kinetune picks for the song
kinetune quote lyric-video --song-id SONG_ID --look '{"lyric_style":"neon","background":{"kind":"clips","sources":{"moods":["city"],"folders":[]}}}'
```

A lyric video is made from its song: leave `--look` out and it gets the song's draft (`kinetune songs draft`). Change any part of it in `--look`:

| Part | What it does |
|---|---|
| `"lyric_style"` | How the words move. `kinetune options` lists them. |
| `"colours"` | **New.** The video's colours apart from its lyric style: `"style"` (the style's own, the default), `"cover"` (the song's cover's colours) or a set id from `kinetune options` `colours` (Midnight, Ember, Neon…). |
| `"background":{"kind":"clips",…}` | Short clips cut on the beat, from Stock collections and your own folders. |
| `{"kind":"visualizer"}` | A visualizer instead of clips. |

`--display '{"clips":false}'` leaves the clips out (the video's ground in its colours, with its visual if it has one), and `--display '{"song":false}'` leaves the song out (a silent video). `--display '{"motion":false}'` holds the picture still (no pulse, punch-in, shake or camera move). No headline shows unless you pick one: `--display '{"headline":"new-release"}'` (or `out-now`, `coming-soon`, `listen-now`). A song with no vocals makes a **Visualizer**: its cover and motion, no lyrics.

<details>
<summary><b>Finding clips</b></summary>

<br>

- `kinetune options` lists the Stock collections as `clip_moods`, in three groups: Feelings, Places & textures, and Seasons & holidays.
- `kinetune clips browse city --shape tall --sort best` looks inside one.
- `kinetune clips similar CLIP_ID` finds more like a clip.
- `kinetune clip-folders list` shows My footage.
- `kinetune clip-folders import FOLDER_ID --stock-id ID` cuts a stock video from `kinetune stock search` into one of your folders.

</details>

## Your songs

### The song's own lyrics

Every song is transcribed, and a transcription can mishear a word. Give the song its lyrics (plain text, Suno `[Verse]`/`[Chorus]` tags are fine, or an `.srt`, `.vtt` or `.lrc` file) and videos spell every word your way and break lines where you do; the timing still comes from the audio.

```bash
kinetune songs create --artist-id ARTIST_ID --title "Midnight Drive" --audio ./midnight-drive.wav --cover-art ./cover.jpg --lyrics-file ./midnight-drive.txt
kinetune songs set-lyrics SONG_ID --lyrics-file ./midnight-drive.srt   # add or replace them later
kinetune songs clear-lyrics SONG_ID                                    # back to the transcribed words
```

> [!NOTE]
> **Vocals missed?** When the analysis heard a song as instrumental, listen again with vocals: `kinetune songs transcription-price SONG_ID --vocals` shows the credits, then `kinetune songs transcribe SONG_ID --vocals --credits N` finds the words (nothing is charged if none are heard).

### The song's brief

Every director reads the song's brief first: what it is about, its story, how the feeling moves through its sections. `songs get` shows it (`brief`). When it reads the song wrong, correct it; your version is kept until you ask for a rewrite.

```bash
kinetune songs edit-brief SONG_ID --theme "A daughter talking to her late father about the life he missed"
kinetune songs rewrite-brief SONG_ID --credits N                       # drop your correction, read the song again
```

### Covers and files

A song without cover art gets one with `set-cover` too. A new cover goes in use and the one before stays on the song (`covers list`); videos already made keep theirs, and everything made next uses it. `songs download` saves the cover in use at full size (3000 px for a made cover) and the audio as uploaded, named "Artist - Title".

```bash
kinetune songs set-cover SONG_ID --cover-art ./new-cover.jpg
kinetune songs download SONG_ID --out ./release    # both
kinetune songs download SONG_ID --cover            # only the cover (--audio: only the audio)
```

### Find artists and songs

Lists return 50 per page, sorted by name; search with `--q` and page with `--limit` (1-100) and `--offset`.

```bash
kinetune artists list --q "nova"                          # part of the artist name
kinetune songs list --q "tide" --limit 20                 # part of the title or the artist name
kinetune songs list --status ready --sort newest          # analyzed songs, latest uploads first
kinetune songs list --artist-id ARTIST_ID --offset 50     # the next page of one artist's songs
kinetune songs list --sort newest --include videos       # what each song has: lyric videos, Canvases, music videos, your drafts
```

### Bring in your released songs

Link the artist to their released songs once, then import them by id: Kinetune fetches the audio and uses each release's cover.

```bash
kinetune artists find --q "Nova Lane"                       # the catalog profiles that match, with their covers
kinetune artists link ARTIST_ID --catalog-artist-id 6803333408 --catalog-confirmed
                                                            # another name? add --rename-to-catalog-name to rename the artist to it
kinetune songs released ARTIST_ID                           # newest first; song_id when it's already in Kinetune
kinetune songs import --artist-id ARTIST_ID --track-ids 6817595861 --track-ids 6816549264
kinetune songs imports                                      # queued, fetching, done (song_id) or failed (why)
kinetune songs import-audio IMPORT_ID --audio ./master.wav  # one we couldn't fetch: give the file
```

Unreleased songs: `songs create` without `--title` names the song from the file's tags (then its file name), so a folder goes in with one line. The same song twice is refused.

```bash
for f in ./masters/*.wav; do kinetune songs create --artist-id ARTIST_ID --audio "$f"; done
```

## Make a song with AI

No song yet? Kinetune makes one for the artist with an AI music model: from an idea (lyrics written for you, a few credits a write), your own lyrics, or an instrumental. Each take comes back as an ordinary song of the artist, ready for videos.

```bash
kinetune songs write-lyrics --artist-id ARTIST_ID --idea "a late drive home after the last show" --credits CREDITS   # song.write_lyrics in `kinetune options`
kinetune songs quote-new --artist-id ARTIST_ID --model lyria-3-5 --style "dream pop, 92 bpm, warm synths" \
  --lyrics '{"source":"written","text":"[Verse 1]\n..."}' --takes 2
kinetune songs make --artist-id ARTIST_ID --model lyria-3-5 --style "dream pop, 92 bpm, warm synths" \
  --lyrics '{"source":"written","text":"[Verse 1]\n..."}' --takes 2 --credits CREDITS_FROM_QUOTE
kinetune songs creation CREATION_ID       # each take, and the song it became
kinetune artists set-voice ARTIST_ID ...  # sing in the artist's own voice (their consent, 15-30 seconds of it)
```

## Music videos

The song's artist performs the video, lip-synced, made from their **character**. Plan the storyboard, test the chorus, then make the whole thing.

```bash
kinetune plans ideas --song-id SONG_ID                     # the song's ideas, and what new ones cost (price.counts)
kinetune plans write-ideas --song-id SONG_ID --category story --count 2 --credits 5   # ideas to pick from (spends credits)
kinetune plan music-video --song-id SONG_ID --credits 12 --category story --idea '{"ideas_id":"IDEAS_ID","index":1}'
kinetune plan music-video --song-id SONG_ID --credits 12 --category cinematic --aspect-ratio 16:9 --trim '{"start_seconds":32,"end_seconds":96}'
kinetune plan music-video --song-id SONG_ID --credits 12 --extends VIDEO_ID --side after --trim '{"start_seconds":96,"end_seconds":150}'   # the next part of a delivered one
kinetune plan music-video --song-id SONG_ID --credits 12 --revise '{"plan_id":"PLAN_ID","note":"night instead of day, more city lights"}'
kinetune plans change-shots-price PLAN_ID --shots 4         # what changing only those shots costs
kinetune plans change-shots PLAN_ID --shots '[{"shot":4,"note":"full body, the camera moving with her"}]' --credits N   # only those shots
kinetune plans get PLAN_ID
kinetune plans storyboard PLAN_ID                          # every shot with the pieces it is made from (places, outfits, props)
kinetune plans pictures PLAN_ID                            # those pieces, drawn and checked with the storyboard
kinetune quote music-video --song-id SONG_ID --plan-id PLAN_ID
kinetune create music-video --song-id SONG_ID --plan-id PLAN_ID --test   # the chorus's shots first, at the model's lowest quality
kinetune create music-video --song-id SONG_ID --plan-id PLAN_ID   # quotes first and asks
kinetune videos wait VIDEO_ID --timeout 10800
```

| Step | What happens |
|---|---|
| **1. Character** | Make the artist's character from photos, a finished sheet or a few words (`kinetune characters start`). |
| **2. Ideas** | Optional: one to three ideas to pick from (title, logline, look, who), each priced; the storyboard is then written from the one picked. |
| **3. Plan** | The director's concept and its shots, in about a minute. Writing it costs credits, and so does every rewrite. |
| **4. Test** | `--test` makes the first chorus (about 20 seconds) at the model's lowest quality (480p for most), to see the face, the look and the lip-sync. |
| **5. Make** | Quote and create with the plan id: the video is made from exactly that plan. |
| **6. Revise** | After delivery, change it shot by shot: the director's rewrite, then the shots made again. |

<details>
<summary><b>Characters, models and quality</b></summary>

<br>

- **Character.** Make it first: `kinetune characters start --photos ./nova-1.jpg ./nova-2.jpg --rights-confirmed --credits N` (reading them: `credits.character_read` in `kinetune options`), then `characters draw` for the price it shows and `characters keep REQUEST_ID --artist-id ARTIST_ID`. Or add a finished sheet with `--mode add`, which is only read. Cast someone made up from a few words with `kinetune characters start --mode describe --description "Late twenties, a short silver bob, freckles" --credits N` (drawn for credits like photos, kept AI-made).
- **Artist photos** (`kinetune artists photos …`) were removed in 2.0.0: every video keeps the artist from their character.
- **Models.** `--model` picks one of Kinetune's music video models: `one-take` by default (MiniMax H3 Max: shots cut between the lines, 15 seconds to 10 minutes, about 5 minutes to make per minute of song), or `seedance-2-0`, `seedance-2-0-fast`, `seedance-2-0-mini`, `seedance-2-5` when offered to you. `GET /options` lists the ones offered to you with what each makes.
- **Face check.** A real person in a model that needs a face check (`face_check` in `GET /options`) passes it first: `kinetune characters face-check start CHARACTER_ID --model seedance-2-5 --consent` once they agreed, which gives the page they open on their phone.
- **Price and quality.** The price follows the length (the whole song or a section) and the quality, one of those `GET /options` lists for the model (`480p`, `720p`, `768p`, `1080p`, `4k`). Left out, the model's default (768p for MiniMax H3 Max, 720p for Seedance); a sharper one is the same video for more credits.
- **Kinds** (`--category`): `performance` (default), `cinematic`, `story`, `surreal` and the others `GET /options` lists.
- **Visual styles** (`--style`): `natural`, `film`, `golden-hour`, `neon-night`, `noir`, `vintage`, `dreamy`, `super-8`, `vhs`, `documentary`, `glossy-pop`, `indie`, `cyberpunk`, `y2k`, `lofi`, `painterly`, `anime`, `clay`, `felt`, `collage`, `epic-fantasy`, `miniature`, `3d-animation` (some models make only some; `GET /options` lists each with its image). Leave `--style` out and the director picks one.

</details>

<details>
<summary><b>The artist kit: outfits, places and props</b></summary>

<br>

The artist kit holds their outfits and the workspace's places and props, each with an @handle a brief can mention:

```bash
kinetune kit add --kind prop --name "Chrome mic" --stock-id ID --crop '{"x":0.3,"y":0.2,"w":0.25,"h":0.4}'
# or --file ./mic.jpg --rights-confirmed
# or drawn from words (the price first, then --confirm --credits N); it waits in the kit to be kept
kinetune kit describe --owner-artist-id ARTIST_ID --kind place --name "Night diner" --description "A neon-lit diner at night, red vinyl booths"
```

- Then `--direction "the @chrome-mic in hand"`: a mentioned piece is used exactly as it is, and the director designs the rest.
- `--scenes '{"mode":"stock"}'` sets the places it leaves open in real ones the director finds (empty of people, the artist put into them); `kinetune plans swap-place --plan-id PLAN_ID --place 1 --stock-id ID` changes one place's photo.
- Words in (parentheses) in the lyrics are backing vocals, sung off camera.
- Once the direction mentions a kit piece the video shows only what the kit's pictures show (no other place, prop, person or lighting change). `--no-kit-only` lets the director add to it, `--kit-only` holds it to the kit even without a mention.
- `--cast '{"outfit_kit":"blue-set"}'` dresses the artist in a kit outfit in every shot (left out, the director picks).

**Other angles of a place.** `kinetune kit angles KIT_ID --angles reverse,low,overhead` prices them (pick one or more of `wide`, `three-quarter`, `side`, `reverse`, `corner`, `low`, `high`, `overhead`, `detail`, `framed`); add `--confirm --credits N` (the price shown) to draw the same set from those angles. Each comes back as a new place, `pending` until `kinetune kit update KIT_ID --kept` keeps it or `kinetune kit delete KIT_ID` leaves it out. A brief that mentions places of one set gets them as one set, and the director cuts between them.

</details>

<details>
<summary><b>Directing: cues, storyboards and pictures</b></summary>

<br>

**Pin a change to a lyric or a time** in the direction: `--direction 'On "Drop it" cut to @rooftop-club. @grandma appears on "She said yes".'` (on every "…" for each time the words are sung, or at 1:05 for the song's time). A shot starts exactly there, in the first kit place the sentence names, with the characters it names appearing in it; `kinetune plans get` shows it as `shots[].cue`.

**The storyboard.** Plan it first: the director's concept and its shots (cut between the song's lines) with their lyrics, how each comes in (a cut, or carrying on in a continuous take) how it is framed (`camera`: size, angle and move), and the pieces its shots use, drawn and checked: each place empty and its set angles, each person dressed in their outfit, each designed prop alone. Every model makes each shot from its pieces; no opening frames are drawn. It takes a minute or two.

- Writing it costs credits, and so does every rewrite: `kinetune plans list --song-id SONG_ID [--model …] [--category …] [--start-seconds N --end-seconds N]` shows the price for that model, kind and part of the song (`price.credits`: the direction plus the most its pieces cost, `price.pieces`: at most `pictures` places, angles and props at `picture_credits` each and `sheets` people in their outfits at `sheet_credits` each, every one with its picture check), sent as `--credits N` (charged once written, only the pieces drawn, one drawn for an earlier draft costing nothing; nothing if it fails).
- Change only some shots, at the price `kinetune plans change-shots-price PLAN_ID --shots 4,7` gives: `kinetune plans change-shots PLAN_ID --shots '[{"shot":4,"note":"full body"},{"shot":7,"note":"from behind"}]' --credits N` (up to 12, numbered as `plans storyboard` numbers them). It is the next version, with every other shot, place, outfit and picture exactly as it was; `changed` says what each shot was before. Charged once it is saved, nothing when a note is refused or it fails.
- Rewrite all of it with a note until it's right, then quote and create with its plan id: the video is made from exactly that plan, with no creative direction line in its quote, and no lines for the pieces the storyboard drew.
- Without `--plan-id`, the director plans the video while it is made.
- Every rewrite is a version of the same storyboard: `kinetune plans versions PLAN_ID` lists them, `kinetune plans delete-version PLAN_ID VERSION_ID` deletes one (not one a video was made from; its pictures stay).

**A storyboard's pictures.** The director covers every place from the angles its shots need (`places[].angle`), draws the outfits on its people and may design the props a shot turns on (`designed_props`).

- `kinetune plans pictures PLAN_ID` lists them by key (`place:3`, `outfit:1`, `person:1`, `prop:2`) with their pictures.
- Writing the storyboard draws them. `kinetune plans draw-pictures PLAN_ID` draws one that failed (`--pictures KEY`), or one again with `--redraw` (`--confirm --credits N` draws them; any left undrawn is drawn with the video, in its quote). Each drawn one waits in the artist's kit, `pending`, until kept.
- `kinetune plans drop-angle PLAN_ID PLACE` leaves an angle out.

**Testing first.** `--test` makes only the plan's test shots (the first chorus, about 20 seconds) at the model's lowest quality (480p for most), with the plan's seeds and pictures, to see the face, the look and the lip-sync before the whole video; its quote's `test` says which shots and seconds. A test has no outro and is never revised; order the whole video from the same `--plan-id` afterwards.

</details>

<details>
<summary><b>Revising after delivery</b></summary>

<br>

While `revisable_until` (`videos get`) is ahead, change it shot by shot. `videos get` lists each shot with its seconds and `frame_url`, a picture of the shot as it came out. The director rewrites the shots you name into a plan, for `rewrite_credits` each; quote and create it with the video's quality: only the shots made again are charged, and the revision is a new video.

```bash
kinetune videos revision-prices VIDEO_ID                  # the rewrite's, each shot's credits, and the setup paid once
kinetune videos revise VIDEO_ID --shot 3 --note "closer on her face" --credits N
kinetune videos revise VIDEO_ID --shots '[{"shot":3,"note":"closer on her face"},{"shot":7,"note":"night, not day"}]' --credits N
kinetune quote music-video --song-id SONG_ID --plan-id PLAN_ID --quality 768p
```

- **Edit it, free.** While `editable_until` is ahead, everything but filming a shot again: which take each cut plays, a cover over any cut (with a picture nobody sings in), a part taken out of a shot nobody sings in (`plays`: the rest slows down to fill its time, at most by 30%), framing, filters, effects, transitions, the length and the release card. Take `edit` from the answer, change it and send it back whole; the song and the lip-sync never move. Making it is a new version, and costs its render, by length and quality.

  ```bash
  kinetune videos get-edit VIDEO_ID
  kinetune videos edit VIDEO_ID --input edit.json           # {"edit": {…}}
  kinetune quote music-video --song-id SONG_ID --edit '{"video_id":"VIDEO_ID"}'
  ```
- **The director's notes.** `videos get` also shows `music_video.review`: each shot that needs a fix or could be better, with the moment, what's wrong in one line and a revision `note` ready to pass to `videos revise` (an empty list: every shot passed). Nothing is made again on its own.

</details>

<details>
<summary><b>The artist image</b></summary>

<br>

The artist image, their picture on the artist page and in lists, is uploaded directly and never shown to a model. The crop is optional, and an https URL works too.

```bash
kinetune artists image set ARTIST_ID --image ./nova.jpg --crop '{"x":0.1,"y":0,"size":0.8}'
kinetune artists image remove ARTIST_ID
```

</details>

## Cover art

Kinetune's cover art director makes 1 to 4 covers for an analysed song, each a different idea, in about a minute. Price the round first and send the same credits; only covers that pass their check are charged. Needs a paid plan.

```bash
kinetune covers quote --count 2                    # credits for 2 covers, and redraw_credits
kinetune covers make --song-id SONG_ID --count 2 --credits 190 \
  --style painted --vibes sad --vibes space --artist never \
  --idea "A motel pool at night" --words title       # words are lettered in, spelled exactly as the song
kinetune covers make --song-id SONG_ID --count 2 --credits 190 \
  --artist always --outfit KIT_ID                    # the artist in one of their kept outfits (from covers list)
kinetune covers get REQUEST_ID                     # each cover as it is drawn
kinetune covers redraw REQUEST_ID --cover-id COVER_ID --note "Warmer, the moon bigger" --credits 40
kinetune covers list SONG_ID                       # the one in use marked, what more cost, the artist's kept outfits
kinetune covers use SONG_ID COVER_ID
kinetune covers delete SONG_ID COVER_ID            # for good
```

| Flag | Choices |
|---|---|
| `--style` | `auto` (the director's pick, the default), `portrait`, `snapshot`, `film-still`, `object`, `place`, `painted`, `illustrated`, `cartoon`, `anime`, `collage`, `3d`, `graphic`, `type` |
| `--vibes` | Up to two: `dark`, `sad`, `romantic`, `aggressive`, `luxury`, `aesthetic`, `urban`, `hood`, `space`, `surreal`, `vintage` |
| `--artist` | `auto`, `always` (needs their character) or `never`. With the artist, a song about two people may also show the other person, always an invented one. |
| `--words` | `none`, `title` or `artist_title` (the `type` style needs words) |
| `--outfit` | With `--artist always`: a kept outfit's id (`kit_…`, from `covers list` `outfits`) the artist wears on every cover. Left out, the director designs a new look for the song: clothes, accessories, hair and make-up. |

Every cover a song has had, made or uploaded, stays on it until you delete it. The song keeps its cover until you pick another; videos already made keep theirs.

## Artist pages

An artist workspace's (or label's) artists each get a page at `kinetune.com/@handle`: their newest release, where to listen, videos, releases, links and an about. Claim the address, edit the draft, then publish it (owners and admins).

```bash
kinetune artists page check novalane --artist-id ARTIST_ID      # free, or why not (taken, reserved, yours) with suggestions
kinetune artists page claim ARTIST_ID --handle novalane          # --take-from-profile moves your own username here
kinetune artists page update ARTIST_ID --theme paper --genres Alt-pop --place "Montréal"
kinetune artists page update ARTIST_ID --sections '[{"id":"about","type":"about","text":"From Montréal."}]'  # replaces every section
kinetune artists page preview ARTIST_ID                          # the draft as fans will see it
kinetune artists page publish ARTIST_ID                          # live; unpublish takes it offline, everything kept
kinetune artists page stats ARTIST_ID --days 30                  # views, visitors, clicks by day, service, link and referrer
```

<details>
<summary><b>The page's links</b></summary>

<br>

The page's links are the artist's profiles on other services. Linking Apple Music (`artists link`) looks for the others automatically; found ones stay unconfirmed until the artist says they are theirs.

```bash
kinetune artists profiles list ARTIST_ID                         # in page order, with the automatic search's state
kinetune artists profiles update ARTIST_ID PROFILE_ID --confirmed   # or --state hidden, --title "Tour dates", --url …
kinetune artists profiles add ARTIST_ID --url https://www.instagram.com/novalane
kinetune artists profiles order ARTIST_ID --order PROFILE_ID --order PROFILE_ID
kinetune artists profiles remove ARTIST_ID PROFILE_ID            # for good: never found again (hide it to keep it)
kinetune artists profiles discover ARTIST_ID                     # look again, in the background
```

</details>

## Share and suggest

```bash
kinetune videos share VIDEO_ID                                   # a lyric video or Canvas, into the Community
kinetune videos share VIDEO_ID --rights-confirmed                # a music video: you may show the artist publicly
kinetune videos share VIDEO_ID --socials --credit-handle @novalane   # Kinetune may also post it, crediting you
kinetune videos unshare VIDEO_ID                                 # private again

kinetune ideas list --q "tiktok"                 # the Community board, most voted first (--sort new, --status open, --yours)
kinetune ideas vote IDEA_ID                      # or unvote; follow / unfollow for an email when it ships
kinetune ideas suggest --title "Export a 15-second cut of the hook for TikTok"
```

A public music video's concept becomes reusable by anyone (never the people in it): `kinetune concepts list`, `concepts get`, and `concepts delete` for your own. Agents ask before sharing and pass `--rights-confirmed` and `--socials` only when the person said so.

## For agents and scripts

| | |
|---|---|
| **Input** | Path ids are arguments, fields are flags, `--input file.json` (or `-` for stdin) takes the whole request. |
| **Schemas** | `kinetune schema <command>` prints a command's JSON input schema; `kinetune openapi` prints the whole API. |
| **Spending** | `--yes` skips the question; `--max-credits N` refuses anything pricier. |
| **Exit codes** | `0` done · `1` API or network error · `2` invalid usage or over `--max-credits` · `3` not signed in or not allowed |

Commands, the REST API, the MCP server (`https://kinetune.com/mcp`) and the n8n node share one definition of every operation.

## More from Kinetune

| | |
|---|---|
| 🌐 **The app** | [kinetune.com](https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=cli) on the web, with the [iPhone](https://apps.apple.com/app/id6821154371) and [Android](https://play.google.com/store/apps/details?id=com.kinetune.app) apps |
| 🤖 **Agents** | [kinetune/skills](https://github.com/kinetune/skills): the Kinetune skill for Claude Code, Codex and Cursor, and the MCP server |
| ⚙️ **Automations** | [kinetune/n8n-nodes-kinetune](https://github.com/kinetune/n8n-nodes-kinetune): the n8n node |
| 📚 **Docs** | [Developer docs](https://kinetune.com/developers?utm_source=github&utm_medium=readme&utm_campaign=cli), the [CLI docs](https://kinetune.com/developers/cli?utm_source=github&utm_medium=readme&utm_campaign=cli) and [pricing](https://kinetune.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=cli) |
| 💬 **Help** | [Open an issue](https://github.com/kinetune/cli/issues) or write to support@kinetune.com |
