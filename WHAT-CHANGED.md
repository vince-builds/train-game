# What changed, and how to undo it

Everything here is always on. The on/off switches that used to be in Settings are gone, and anything that was switched off on a device is on again there.

To undo something, ask Claude to take it out, or go back to one of the backup folders below. Saved stars, stickers, trains, gears and railways are not touched.

To take something out for good, delete the files listed next to it and run `build.ps1`.
To go all the way back, use one of the folders in `Backups`, beside this one: `train-game-backup-2026-12-31` is the game before any of this, `train-game-backup-2026-12-31-narrator` is the one with the narrator, and `train-game-backup-2026-12-31-screens` has the narrator, Ray's railways and Ray's toys, but not the new screens or the wooden track. `train-game-backup-2026-12-31-before-3d` is everything up to the wooden track and hidden whistles, with the switches still in Settings. `train-game-2026-12-31-3d` is the version with the 3D ride, the house button and the old Rescue train, as it was put on the live page. `train-game-2026-12-31-expert` is that and Expert, before Track puzzles and the new Rescue train. `train-game-2026-12-31-puzzles-rescue` has those too, and is from before the 3D explorer. `train-game-2026-12-31-explorer` has the 3D explorer, before the workshop upgrades worked in it.

On 31 December 2026 the 11 oldest backup folders were moved out of `Backups` to keep it small. They are still in the offline backup on the laptop: `C:\Game Backups\Ray's Train Game 2026-12-31\Backups`.

On 31 December 2026 the live page and the Netlify folder were updated with Expert, Track puzzles, the new Rescue train, the 3D world with working workshop upgrades, and "Softer bumps!". `train-game-2026-12-31-live-3d-world` is a copy of that version (page version 1798701241-d729). To undo that update, put the `index.html`, `ride3d.js` and `pics` from `train-game-2026-12-31-3d` back on the live page (page version 1798696016-e6e5), and use `ray-train-netlify-2026-12-31-3d` as the Netlify folder. What was won in puzzles, rescues, Expert and the 3D world is not kept in the older version once it saves.

Later on 31 December 2026 the live page and the Netlify folder were updated again, with Ray's big railway in 3D and the new track editor (page version 1798725803-6c9a, Netlify version 4a325f70443c). To undo that, put `index.html` and `explorer.js` from `train-game-2026-12-31-live-3d-world` back on the live page (page version 1798701241-d729), and use `ray-train-netlify-2026-12-31-live-3d-world` as the Netlify folder. The older version does not keep new railways or big railway stars once it saves. In between, `train-game-2026-12-31-big-railway` has the railway but not the editor, and `train-game-2026-12-31-track-editor` has both, before the train hopped to the next track.

Later still on 31 December 2026 the live page got a longer train in Explore the world (it grows with every friend, and friends can get off at other places), and one track editor that joins the best of the old and the new one (rivers, trains with cars, passengers, every toy, twelve places). The page version is 1798747833-857d. This folder and `ray-train-netlify` were brought in step with it from the laptop. To undo both, put the files from `Backups/changed-files-2026-12-31-before-combined-editor` back.

These two changes were made in the finished page first: `builder.js` and `explorer.js` come ready made from Claude's project files, and `index.html`, `addons/40-carry.js`, `addons/87-track-editor.js` and 16 recordings in `voice/michael` go with them. `build.ps1` was not run again.

On the afternoon of 31 December 2026 Ray's page got ten kinds of train everywhere in the game (pick one in the Train workshop, Train type), railway toys that do real jobs, and Levels in Build a track: 11 rugs where deliveries build something and open the next rug. The page version is 1798751573-5456 (with full screen, below; without it 1798750519-8a1c). To undo it, put the files from `Backups/changed-files-2026-12-31-before-levels` back. Going back loses what was won in the levels.

This was made in the finished page first. `builder.js`, `explorer.js`, `railway.js`, `puzzles.js` and `rescue.js` come ready made from Claude's project files. `index.html`, five files in `addons` and 126 recordings in `voice/michael` go with them. `build.ps1` was not run again.

- **Full screen.** On a tablet or phone, tapping Play fills the whole screen. A button in the top bar of the main menu turns it off and on, and that choice is remembered on the device. There is no button where the browser does not allow full screen, such as an iPhone. It is `addons/73-full-screen.js`; delete that file and build to remove it. In the Netlify version, a game opened from its Home Screen icon starts in full screen by itself where the browser supports it (`netlify/manifest.webmanifest`).

On the evening of 31 December 2026 Ray's page got four new things at once. The page version is 1798759222-55dc. To undo them, put the files from `Backups/changed-files-2026-12-31-before-rewards` back over these. Stars won before are kept either way; going back hides what was won in the new parts.

- **Explore the world** has islands with natural shapes, and 78 golden whistles are hidden around the game (`explorer.js`, `addons/71-hidden-whistles.js`, `addons/85-explorer.js`).
- **One set of rewards** for every game: railway jobs, stickers, gears and train parts (`addons/90-rewards.js`), and a 3D Train workshop and mechanic (`addons/91-garage.js`, `garage.js`).
- **Harder Letters, Numbers and Freight yard** (`addons/75-learning.js`, `addons/76-yard-jobs.js`, `addons/30-freight.js`).
- **303 new recordings** in Michael's voice. They are in `voice/michael` and, for the page, in a file of their own, `voices2.js`, so that `index.html` does not get too big. `build.ps1` leaves those out of the page.

This was made in the finished page first. `build.ps1` has a small change for `voices2.js` and has not been run since. `netlify/make.ps1` could not be changed from here: before it is run again, add `'garage.js', 'voices2.js'` to its list of files, after `'builder.js'`. The Netlify folder itself is up to date. The main script in `index.html` has changes too. `rules/rewards.blood` is a checked copy of the reward sums that has not been compiled yet, and the harder games' rules are only in JavaScript so far.

Later that evening Vince's new recordings went in: 72 lines from the script, 10 more secret messages for the golden whistles, and 5 extra lines of Vince's own. To undo it, put the files from `Backups/changed-files-2026-12-31-before-new-voices` back.

- The recordings are in `voice/vince`, `voice/hidden` and `voices2.js`.
- `addons/92-own-words.js` plays the 5 extra lines: when the game opens, after a big finish, after a mistake (at most once a minute), at bedtime (once an evening after 7:30 PM, on the main menu) and on the birthday picked in Settings. Delete that file and build to remove them.

On 1 January 2027 quiet music was added to the games: nine tunes made for this game, in `music/`, played by `addons/95-game-music.js`. A button with a note on it, beside the house, turns it off and on. The menu song and the tunes of the train maps are as before. To undo it, put the files from `Backups/changed-files-2027-01-01-before-music` back, or delete the addon and `music/` and build. `netlify/make.ps1` does not know about `music/`, `garage.js` and `voices2.js` yet, so the Netlify folder was made without it.

On 1 January 2027 Ray's big railway grew through the house (`railway.js`, opened by `addons/86-big-railway.js`): golden parts close the gaps in the track, and the way goes from the rug to the living room, the kitchen, the basement and the garden. The Trains button has the workshop's trains, the trains from Build a track, and the black express for the black track. In Build a track (`builder.js`) the track is made of separate wooden pieces again, with pegs and holes. To undo it, put the files from `Backups/changed-files-2027-01-01-before-house` back.

On 1 January 2027 two parts came together. In the three 3D games (`explorer.js`, `railway.js`, `builder.js`) you can look around with the right mouse button or a finger, sit in the driver's cab, open things to find gold bars, get out and walk, and do jobs on foot: carry something, pull a lever, push something heavy. And there are seven special trains to win (fire, lightning, stars and stripes, rocket, golden, monster truck, crystal), upgrades you can see and feel, a Fast button that builds up, and twelve trophies (`garage.js`, `addons/93-special-trains.js`). To undo it, put the files from `Backups/changed-files-2027-01-01-before-trains-and-jobs` back.

On 1 January 2027, later that evening, the Train workshop got about 90 new things to dress a train up with, 16 outfits with one tap, and three more upgrades for the 3D games: wings, bubbles and a treasure finder (`garage.js`, `explorer.js`, `railway.js`, `builder.js`, `addons/93-special-trains.js`). To undo it, put the files from `Backups/changed-files-2027-01-01-before-outfits` back.

On 1 January 2027 the Train workshop got a Clear button beside Surprise me (`garage.js`, `addons/91-garage.js`). It makes the train plain again, and Undo brings everything back. To undo the change itself, put the files from `Backups/changed-files-2027-01-01-before-clear-button` back.

On 1 January 2027 the game was made faster and smaller. It looks, sounds and plays the same, and saves are not touched. To undo it, put the files from `Backups/changed-files-2027-01-01-before-faster` back (`train-game` and `ray-train-netlify` are both in there), and delete the `voices` folder, `voices.ps1`, `addons/66-smooth-maps.js`, `addons/67-tunes-aside.js` and the `tablet` folder.

- **The voices are files of their own**, in `voices/`, beside `index.html`, and the game no longer waits for them. `voices.ps1` makes them from the `voice` folder and is run by `build.ps1`. The sound itself is copied as it is. 235 of Michael's recordings are left out because Vince says those lines. They come back by themselves if Vince's recording is taken out of `voice/vince` before building. `voices2.js` is gone. If a voice cannot be fetched, the device's own voice reads.
- **The guitar songs are written by a helper thread** (`addons/67-tunes-aside.js`), so the screen no longer freezes when the game or a map opens. All 12 songs were compared and are the same to the last sample.
- **Scenery past the edge of the screen is not drawn** on the train maps (`addons/66-smooth-maps.js`).
- **The 3D parts** (`explorer.js`, `railway.js`, `builder.js`, `garage.js`, `ride3d.js`) keep a shape once it is made instead of making it again, and leave out a check meant for programmers. This was done in the finished files.
- **The lettering** comes from the internet and is no longer waited for.
- `build.ps1 -NoRules` builds without the Blood compiler, with the rules as they were last built.
- `netlify/make.ps1` copies `garage.js`, `music/` and `voices/` too. `tablet/make.ps1` makes the one-file version for a tablet without internet. Run `build.ps1` first.

On 1 January 2027 the game on the website learned to get new versions by itself (`addons/96-new-version.js`). On the main menu or the start page it asks the website whether there is a newer game, fetches it quietly, and opens it once nobody has tapped for three seconds. It never does this in a game, and saves are not touched. It is off in the one-file tablet game and inside claude.ai. To undo it, delete that file and build.

On 1 January 2027 the old flat track builder and the old start menu were taken out. Build a track only opens the curved editor. If that does not load, or 3D stops, it tries once more, and then a page says why, with Try again and Back (`addons/84-opener.js`, `addons/87-track-editor.js`). While the page is still loading, it says "Getting the trains ready" instead of showing half a menu (`index.html`). Railways made in the old builder are still in the save and still move into the new editor. Gone with the old builder: `ride3d.js`, `addons/10-alive.js` (its little jobs), `addons/52-tidy-keep-railway.js`, `addons/53-tidy-sideways.js` and `addons/80-ride-3d.js`. Some of its drawing code is still inside `index.html`, because the new editor and the ready-made railways share parts of it, but nothing opens it. `rules/alive.blood` is left in place, not used. To undo it all, go back to the version before on GitHub.

## New things

| Addition | What it does | Files |
|---|---|---|
| Railway jobs | Places in Build a track ask for little deliveries | `addons/10-alive.js`, `rules/alive.blood`, `rules/alive_tests.blood` |
| Expert | A fourth choice after Hard, with stars of its own. Stop 1 has more trains at once. At stop 2 an arrow locks for a moment after a train goes over. At stop 3 two stations also swap colours, after blinking for 3 seconds. Forever has all three and gets busier slowly. Nobody can lose. Easy, Medium and Hard play as before | `addons/65-expert.js`, `rules/expert.blood`, `rules/expert_tests.blood`, and parts of `rules/rules.blood` and `index.html` |
| Track puzzles | 84 puzzles in 7 worlds: lay a few tracks so that every train gets home. Each hint costs a star, and one star is always left | `puzzles.js`, `addons/20-puzzles-and-rescue.js`, `rules/puzzles.blood`, `rules/puzzles_tests.blood` |
| Drive the train in 3D | New, in place of the old Drive the train: 11 lands joined by one railway, with 22 places and 11 hidden friends to find, dangers to get past, a map and three views. The old one opens only where a device cannot show 3D. The upgrades from the workshop work here too: a faster engine, a magnet that picks up stars from further away, and springs that make a bump push back less (the workshop now says "Softer bumps!", not "Bigger jumps!"). The best score belongs to the old one and is kept | `explorer.js`, `addons/85-explorer.js`, `rules/explorer.blood`, `rules/explorer_tests.blood` |
| Rescue train | New, in place of the old one. Hear the call, pack the right cars, find a way round, then help by hand. Five ranks, from Helper to Rescue Chief | `rescue.js`, `addons/20-puzzles-and-rescue.js`, `rules/rescue.blood`, `rules/rescue_tests.blood` |
| Freight yard | Load cars with a crane, then hook them up like the picture | `addons/30-freight.js`, `rules/freight.blood`, `rules/freight_tests.blood` |
| Move to another device | A code that carries everything to another device. A short word works too, for a save put on the website in `saves/` | `addons/40-carry.js`, `saves/` |
| Recorded narrator | Reads with recordings. The device's own voice still reads typed names | `addons/45-narrator.js`, the `voice` folder |
| Family voice | Uses Vince's 163 recordings. Michael says the rest | the `voice/vince` folder |
| Ray's toys | A sixth shelf in Build a track: roundhouse, turntable, mountain, crane, rainbow, helipad, logs, truck, helicopter, bridge, play rug and black rails. | `addons/60-rays-toys.js` |
| Ray's railways | Four more ready-made railways, at the end of the list | `addons/61-rays-railways.js` |
| Wooden track | Build a track has wooden pieces with grooves, pegs and keyholes. Only the drawing changes, never the railway | `addons/62-wooden-track.js` |
| New start page and menus | One Play button, a main menu, a screen of toy lands, a page for each land, and More games. | `addons/70-new-screens.js`, the `pics` folder |
| Hidden whistles | A golden whistle hides beside a tree, rock or house in every round of the map games, one to find in each land, and one more is on the main menu. That makes 12, counted in the Sticker book. Tapping one plays a hidden recording. Two of Vince's own recordings take turns for now. Nothing shows if `voice/hidden` is empty | `addons/71-hidden-whistles.js`, the `voice/hidden` folder |
| Home button | A yellow house, first in the bar on every screen. One tap goes to the main menu, and from there to the start page | `addons/72-home-button.js` |
| Ray's big railway in 3D | Drive the train now asks where: Explore the world, or Ray's big railway, which is the one on the start page. It has 56 stars, forks, a turntable and four views. Stars are kept for each player in the save as `railway`, and Reset stars clears them. The workshop's Test drive still goes straight to the world, where the upgrades count | `railway.js`, `addons/86-big-railway.js`, `addons/84-opener.js`, `rules/railway.blood`, `rules/railway_tests.blood` |
| New track editor | Build a track opens it. Draw curved track with a finger, put toys down, rub out, undo, and drive it. Where tracks do not join, the train hops to the next one once every star on this one is found. Six places for each player, kept in the save as `rugs`. Railways from the old builder stay as `lands` and can be copied in. The old builder is under Railways, Old builder, and opens by itself where 3D cannot be shown | `builder.js`, `addons/87-track-editor.js`, `addons/84-opener.js` |
| Drive it in 3D | A button in Build a track opens the railway as a toy railway to drive, from behind the train, from the driver's seat or from above. It uses a copy, so the railway never changes | `addons/80-ride-3d.js`, `ride3d.js` |

If `60-rays-toys.js` itself is deleted, saved railways still open, but without the toys that were on them.

### Where things from the old start page and Maps page went

| Before | Now |
|---|---|
| Drive the train, Build a track | Main menu, big tiles |
| Train workshop, Sticker book | Main menu, bottom row |
| Letters, Counting (now called Numbers), Two players, Freight yard | More games |
| The old Rescue train, with its six calls | Gone. The new Rescue train has its tile. The old one is in the backups, and its recordings are in the `not-used` folders in `voice/michael` and `voice/vince` |
| The 11 maps and their stops | Train maps, then the land |
| Easy, Medium, Hard (and now Expert) | On each land's page, and in Settings with what it means |
| The player button, Settings, Sound | The bar on the main menu |
| Stars in total | The bar on Train maps |
| Thanks for the train whistles | Settings, under For grown-ups |
| The train that drove past on the start page | Gone. The black train on the oval moves instead |

`addons/00-base.js` holds the pieces they share. Delete it only if all the others go too.

## Tidy-ups

| Tidy-up | Before | Now | File |
|---|---|---|---|
| Glowing arrow | Nothing showed which arrow to tap | On Easy, the arrow that needs a tap glows | `50-tidy-arrow-hint.js`, `rules/hint.blood`, `rules/hint_tests.blood` |
| Start again works | "Start again" on the pause card did nothing, and "More repairs" in the garage jumped into a map | Both do what they say | `51-tidy-start-again.js` |
| Ask before Start fresh | One tap and one new line lost the whole railway for good | It asks first, with "Keep my railway" in green | `52-tidy-keep-railway.js` |
| Room to build sideways | On a phone held sideways, the land was a strip 77 pixels high | The buttons go beside it, and the land is 321 high | `53-tidy-sideways.js` |
| Bigger buttons | Some buttons were 40 pixels high, and some labels were tiny | At least 48 high, with bigger labels | `54-tidy-bigger-buttons.js` |
| Messages stay longer | Short messages went after 2.4 seconds | They stay at least 3.6 seconds, and longer ones stay longer | `55-tidy-slower-messages.js` |
| Locked parts explain | A locked train part only beeped | It says how many more stars it needs | `56-tidy-locked-parts.js` |
| Next stop glows | All the stops on Maps looked the same | The next one to play glows | `57-tidy-next-stop.js` |
| Gentler Two players | With Easy chosen, trains still ran at Medium speed | They run at Easy speed | `58-tidy-gentle-two.js` |

## Adding narrator recordings

1. Put each recording in `voice/vince` (used first) or `voice/michael` (the computer voice, Kokoro), named after its phrase, such as `you-did-it.mp3`. `voice/PHRASES.md` lists every phrase, and `phrases.json` has the names. To take a recording out, move it somewhere else.
2. Run `build.ps1`. It warns about any recording whose name matches no phrase.
3. Run `netlify\make.ps1` to make the Netlify folder again.

To put Michael back for one line, move that file out of `voice/vince` into the folder `voice/vince/not-used` (make it if it is not there) and run `build.ps1`. Move it back to use it again. Lines that are joined from two halves should be changed together, so that one sentence never has two voices: "The castle has its" goes with "coal!".

## Choosing the hidden whistles

Copy the recordings into `voice/hidden` and run `build.ps1`. Any file names will do. They are used in order of name: the first for Meadow, the second for Seaside, and so on, and the twelfth for the main menu. With fewer than 12 they are used again. Take them all out and the whistles disappear.

## The pictures, the 3D ride, Track puzzles and Rescue train

The game page needs the `pics` folder and the files `ride3d.js`, `explorer.js`, `puzzles.js` and `rescue.js` beside it. When the page is updated, they go with it. `ride3d.js` includes three.js 0.187.0, which is free to use (MIT licence).

## The Netlify folder

`netlify\make.ps1` makes `ray-train-netlify`, beside this folder, from the built game. It adds what is needed to play without internet: `offline.js`, `sw.js`, the icons and `manifest.webmanifest`. None of that is in the ordinary game. Upload the whole folder each time.

## Where things are saved in the browser

- `junction-save`: the game, in the same shape as before, so the older version can still read it. Each player now also has `puzzles` (stars for each puzzle) and `rescue` (stars won and calls answered) and `explorer` (what has been found in 3D). An older version drops those three, and Expert stars, the next time it saves.
- `puzzles.js`, `rescue.js` and `explorer.js` do their own sums while they draw. The same rules are in Blood as a checked reference, and the two were compared. The same goes for the newer Letters, Numbers and Freight yard games (`addons/75-learning.js` and `76-yard-jobs.js`, with `rules/learning.blood` and `rules/yardjobs.blood`): on 2 January 2027 both gave the same answer all 120,182 times. To compare them again after a change, run `node rules/compare-learning.js` with a newly built `yard.wasm`. `yard.wasm` and the page do not have these two rule files in them until `build.ps1` next runs, and the game plays the same either way.
- `junction-extras`: left over from the old switches. Nothing reads it now.
- `junction-rays`: which of Ray's railways have been opened before.
- `junction-whistles`: which hidden whistles have been found on this device.
- `junction-before-code`: the save from just before a code was used, for the "Put back" button.

On the evening of 1 January 2027 the Rocket and Crystal trains swapped places: the Rocket takes 12 gold stickers, the Crystal train takes visiting all 11 lands. Trains already won stay won.

- **The Rocket flies.** With all six upgrades it has a Blast off! button in Explore the world, Ray's big railway and built tracks (`explorer.js`, `railway.js`, `builder.js`, `addons/93-special-trains.js`).
- **One last surprise** for a player who has won everything (`addons/94-night.js`, `night.js`, and small changes in `addons/45-narrator.js`, `84-opener.js`, `85-explorer.js` and `95-game-music.js`).
- **Fixed:** Explore the world did not open for a train that carried the animals on its last car.
- 11 new recordings in `voice/michael`.
- **Wooden track that looks real.** The wooden track in the 3D games now looks like real pieces with pegs and holes. To undo only this, put back `explorer.js`, `railway.js` and `builder.js` from before (that also takes the flying away).

Later on 1 January 2027 the track builder stopped crashing on a very short leftover piece of track, or a single dot of river. One of those in a saved railway kept the whole builder from opening ("Cannot read properties of undefined (reading 'x')"). Saved railways are not changed. It is two lines in `builder.js`. To undo it, put `builder.js` back from the version before.

On 2 January 2027 **secret words** were added: a page with big letters, opened from Trophies in the sticker book. The words and what they give are a short list at the top of `addons/97-secret-words.js`: gears, monster, lightning, crystal, gold, rocket, upgrade, alltrains and workshop.

- A word can be used as often as wanted, and turned off again under "Your words". What was won stays either way.
- What a word gives is kept apart in the save (`bank.free`), so it wins no trophies and does not open the last surprise. Gears from a word are spent first, and what they bought stays and counts as bought.
- One train is always left to upgrade with gears.
- To undo it: turn the words off, delete `addons/97-secret-words.js` and build. Small changes that can stay are in `index.html` and `addons/40-carry.js`, `90-rewards.js`, `91-garage.js` and `93-special-trains.js`.

On 2 January 2027 the Sticker book got story books (`addons/97-story-books.js`). Its first page is now a shelf of six short stories to read, or to have read aloud, and stickers can be stuck on every page. Sticking one never uses it up. Animals, Games and Trophies are the pages after it, as before. To undo it, delete that file, take `tales` out of `index.html` and `addons/40-carry.js`, and build.

- What is stuck where is in `junction-save`, as `tales` for each player, and goes along with a code for another device. An older version drops it the next time it saves.
- 151 new recordings in `voice/michael`, in a file of their own, `voices/7-stories.mp3` (one more line in `voices.ps1`).

Later on 2 January 2027 the secret words were hidden in Explore the world, one to an island. Each of the nine words is on a small board inside a heap of rocks, and each of those islands has two empty heaps as well. They are found by getting out of the train and walking round the rocks. "Look" picks a word up. Nothing is hidden in the Meadow or on the Moon island.

- When the whole game is beaten, all nine words come up on the real Moon at the end, and "Secret words" there shows them as a list. Tapping the Moon trophy shows it again.
- Words that were found show under the letters on the Secret words page.
- "gold" is written back to front and "gears" is upside down.
- Words give no stars, gears or trophies until they are typed in. The ones found are in the save as `bank.free.n` and go along with a code for another device. An older version drops them the next time it saves.
- The list is `BITS` in `addons/97-secret-words.js`. Where the heaps stand is in the finished file `explorer.js`. The end is in `night.js`; its pictures did not change.
- 6 new recordings in `voice/michael`, in a file of their own, `voices/8-secret-words.mp3` (one more line in `voices.ps1`).
- To undo it: take `notes` and `all` out of `plus.words` in `addons/97-secret-words.js`, and `words` out of `addons/94-night.js`, and build. The heaps, boards and the list on the Moon are then gone.

Later on 2 January 2027 Vince's own readings of all six stories went in, with "The end!", "This page is full of stickers!" and 13 big moments, such as "You won a trophy!" That is 165 recordings in `voice/vince`. Michael's stay in `voice/michael` and come back by themselves if Vince's are taken out before building.
