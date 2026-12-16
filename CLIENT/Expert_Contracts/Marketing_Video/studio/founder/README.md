# Expert Contracts | Founder introduction

**Private pitch film**  ·  46.5 seconds  ·  30 fps  ·  English

Open the files in `Marketing_Video`. Open **Founder-Share.mp4** first for a 13.3 MB full HD preview. **Founder-Introduction.mp4** is the higher bitrate master. **Founder-Cover.jpg** is a full HD still from 1.2 seconds. Use **Founder-Before-After.mp4** to show the original recording and the finished edit in sync. **Founder-Vertical.mp4** has a separate phone layout. Each uses the same voice performance and supports **Founder-English.srt** as an optional caption track.

## Editorial choices

- **0:00–0:09**  Shaik Faiazuddin introduces his background in contracts and project management. The 30 years describe his own career.
- **0:09–0:19**  The companies appear as career experience. The industrial scenes are illustrative. They do not identify project sites, clients or endorsements.
- **0:19–0:30**  The founder returns against a sunset as he describes starting Expert Contracts. The EC mark assembles and a rectangular portrait introduces the service sequence.
- **0:30–0:41**  One illustrated project connects a schedule delay, an extension of time claim, a budget, a bill of quantities and an architectural model. All figures are examples.
- **0:41–0:46.5**  His thank-you leads into the consultation invitation and contact information.

The closing line, "Clear contracts. Controlled projects. Confident decisions.", is proposed campaign copy. Before a public release, confirm the founder's approval for footage and voice reuse, the spelling of his career references, and the current free consultation offer and contact details.

## Picture and sound

The supplied `Original_Video_1080p.mp4` is 1916 × 1080 at 60 fps. Both versions use that recording for the founder. The supplied 1276 × 720 matte is aligned and resized to isolate his portrait. Framing above the desk excludes the old burned-in captions. The original stays intact in the comparison. The source footage limits fine facial detail in close-ups.

`VO.wav` provides the complete, unretimed voice. The mix applies frequency shaping and level control, lowers the instrumental under speech, and adds transition effects. The score in `public/intro/orchestral.mp3` was generated with vidIQ Lyria 3 Pro for this film at a cost of 25 credits. No synthetic voice or replacement speech was used.

The English sidecar follows the supplied word timings, with small reading holds. The career reference transcribed as "Qatar EDR" is rendered as "Qatari Diar", consistent with the spoken name and the [founder’s career profile](https://www.gulftalent.com/people/shaik-faiazuddin-693393). The caption spelling does not alter the recording.

## Working files

Run commands from `Marketing_Video/studio` in Windows PowerShell. Remotion 4.0.545, Inter and Sharp are installed locally. Keep the original `Media_Asset/Intro_Video` folder in place for reconstruction. Keep the studio's existing `src/Graphics.tsx`, fonts and `public` assets with the project.

- `founder/Film.tsx` sets up both compositions. `Art.tsx` controls portrait moves and materials. `Scenes.tsx` controls the opening, background footage, career, and logo. `Services.tsx` controls the service titles, data graphics and final offer. `Architecture.tsx` draws the moving blueprint and towers.
- `founder/portrait.cjs` generated 1,267 transparent frames in `public/intro/hdPortrait`. It requires an empty destination name that does not yet exist. For a new take, first check framing, timing and matte alignment. Supply the matching file, the scale factor 1.5, the new destination and the word `all`. Set the corresponding path in `Art.tsx`.
- `node founder/sound.cjs` rebuilds `public/intro/finalmix.wav`. Save a copy of the current mix before changing it.
- `node founder/comparison.cjs` pairs the widescreen master with the original recording up to 42.2 seconds, then cuts to the full-frame closing sequence. It expects the original filenames and stops if the comparison already exists.
- `node founder/verify.cjs Introduction` checks format, frame count, full decoding, mix synchronization and caption timings. Use `Vertical`, `Before-After` and `Share` for the other exports.

### Preview and render

```powershell
npm.cmd run lint
& ./node_modules/.bin/remotion.cmd studio founder/index.tsx --no-open
```

Render with fresh filenames to preserve approved exports. The following commands use the original delivery names and stop if an export already exists.

```powershell
$opts = @('--codec=h264', '--crf=17', '--pixel-format=yuv420p', '--audio-codec=aac', '--audio-bitrate=192k', '--concurrency=2', '--offthreadvideo-threads=1', '--offthreadvideo-cache-size-in-bytes=90000000', '--timeout=120000', '--x264-preset=veryfast')
if (Test-Path -LiteralPath '../Founder-Introduction.mp4') { throw 'Archive the previous master first.' }
& ./node_modules/.bin/remotion.cmd render founder/index.tsx FounderIntroduction ../Founder-Introduction.mp4 @opts
if ($LASTEXITCODE -ne 0) { throw 'Master render failed.' }
if (Test-Path -LiteralPath '../Founder-Vertical.mp4') { throw 'Archive the previous phone edit first.' }
& ./node_modules/.bin/remotion.cmd render founder/index.tsx FounderVertical ../Founder-Vertical.mp4 @opts
if ($LASTEXITCODE -ne 0) { throw 'Vertical render failed.' }
node founder/comparison.cjs
if ($LASTEXITCODE -ne 0) { throw 'Comparison encode failed.' }
$ff = Join-Path (Split-Path (node -p "require.resolve('@remotion/compositor-win32-x64-msvc/package.json')")) 'ffmpeg.exe'
& $ff -n -v error -threads 2 -i '../Founder-Introduction.mp4' -c:v libx264 -preset veryfast -crf 22 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -threads:v 3 -c:a copy -movflags '+faststart' ../Founder-Share.mp4
& $ff -n -v error -threads 2 -ss 1.2 -i '../Founder-Introduction.mp4' -frames:v 1 -q:v 1 ../Founder-Cover.jpg
```

## Supporting footage

The [Mixkit Video Free license](https://mixkit.co/license/modal/videoFree/) applies to these supporting clips. Check current usage terms for the intended release.

- [Glass façade](https://mixkit.co/free-stock-video/huge-building-covered-by-windows-shot-from-below-40680/), [petrochemical plant](https://mixkit.co/free-stock-video/petrochemical-plant-at-night-4359/), [refinery at night](https://mixkit.co/free-stock-video/petrochemical-plant-lit-up-at-night-4360/).
- [Construction site](https://mixkit.co/free-stock-video/buildings-under-construction-aerial-view-4010/), [construction at sunset](https://mixkit.co/free-stock-video/sunset-behind-a-building-under-construction-3971/), [working drawings](https://mixkit.co/free-stock-video/pointing-to-blueprints-1439/), [evening skyline](https://mixkit.co/free-stock-video/real-estate-development-woman-during-sunset-4854/).

