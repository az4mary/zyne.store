# Expert Contracts | Who pays for the extra work?

**Private review copy** · English · 39.5 seconds · 24 fps

The opening puts the viewer in a familiar situation on a building site. The drawings have changed, the deadline has stayed fixed, and somebody has to cover the extra work. Expert Contracts helps project teams review tender terms, document delays and costs, prepare claims and train their staff. The closing invitation asks viewers to book a free consultation.

## Sharing the cut

- Send `Expert-Contracts.mp4` for founder review or a LinkedIn feed preview. The 1080 × 1350 frame gives the project schedule and contact details room on a phone.
- Use `Expert-Contracts-Vertical.mp4` for a full-screen 1080 × 1920 preview. The logo, video windows and text are positioned separately for this frame.
- Both cuts take the same English captions in `Expert-Contracts.srt`. Use the SRT as a separate caption track. The large text in the film carries the message with the sound off.

## Suggested post

The drawings changed. The deadline didn't. Who pays for the extra work?

A revised drawing tells you what changed. The project schedule, site records and cost breakdown help explain what that change meant for the project.

Expert Contracts helps construction teams across Saudi Arabia and the Gulf review tenders, analyse delays and prepare claims. We also train your team to spot risks early.

Book a free consultation at [expertcontracts.ca](https://expertcontracts.ca/) or message us on WhatsApp at +966 535 946 638.

## Sources and release checks

- The supplied company materials informed the EC graduation-cap mark, blue and green colour palette, company details and founder attribution. The updated mark is drawn in `src/Graphics.tsx`. The stated 30+ years refer to Shaik Faiazuddin's experience. The schedule is an illustration.
- [Consultancy and training](https://expertcontracts.ca/services/) · [Company page](https://sa.linkedin.com/company/expert-contracts)
- [Instagram Reel](https://www.instagram.com/reel/Df4FXTLySP_/) · `founder.mp4` · The welcome at 5.08–8.67 seconds uses picture and audio together from the existing clip.
- [YouTube film](https://www.youtube.com/watch?v=SXfWTY5nihQ) · `brand-film.mp4` · The industrial and training scenes use picture only.
- The source films may include synthetic presentation or speech. No voice was cloned. Before a public campaign, confirm permission to reuse the footage, likeness and audio, including any embedded music. Check how the original clips were produced and apply any required platform disclosures. The stock footage and the scenes in the source films are illustrative and do not establish a client relationship.
- vidIQ supplied the English narration by George (14 credits) and a Lyria 3 Pro instrumental (25 credits). The music is retimed for the edit. The local mix adds transition sounds and lowers the music under speech.
- [Mixkit video free licence](https://mixkit.co/license/modal/videoFree/) covers the following supporting shots. Each file in `public` is named after the clip number.

  - [builders reviewing a construction plan closeup 1437](https://mixkit.co/free-stock-video/builders-reviewing-a-construction-plan-closeup-1437/)
  - [person signing a contract 307](https://mixkit.co/free-stock-video/person-signing-a-contract-307/)
  - [pointing to blueprints 1439](https://mixkit.co/free-stock-video/pointing-to-blueprints-1439/)
  - [architect talking to businessmen 4648](https://mixkit.co/free-stock-video/architect-talking-to-businessmen-4648/)
  - [buildings under construction aerial view 4010](https://mixkit.co/free-stock-video/buildings-under-construction-aerial-view-4010/)
  - [sunset behind a building under construction 3971](https://mixkit.co/free-stock-video/sunset-behind-a-building-under-construction-3971/)
  - [real estate development woman during sunset 4854](https://mixkit.co/free-stock-video/real-estate-development-woman-during-sunset-4854/)

## Working project

Remotion 4.0.545 with locally bundled Inter. From the studio folder in Windows PowerShell, `npm.cmd run dev` starts Studio and `npm.cmd run lint` checks TypeScript. Dependencies are already installed here. Run `npm.cmd ci` on a fresh copy with the matching Node version.

The two composition IDs are `ExpertContracts` and `ExpertContractsVertical`. Timing lives in `src/Commercial.tsx`. Edit shots and headlines in `src/Scenes.tsx`, the schedule in `src/Claim.tsx`, and the closing contact card in `src/Finale.tsx`. The logo and shared layouts live in `src/Graphics.tsx`.

`node mix.cjs` rebuilds `public/master.wav` on Windows x64 from the narration, score and Reel. Keep the WAV if only changing pictures. To export new files without replacing the review copies, run the following commands from this folder.

```powershell
npx.cmd --offline remotion render ExpertContracts ../Expert-Contracts-v2.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=2 --offthreadvideo-threads=1 --offthreadvideo-cache-size-in-bytes=150000000 --x264-preset=veryfast
npx.cmd --offline remotion render ExpertContractsVertical ../Expert-Contracts-Vertical-v2.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=2 --offthreadvideo-threads=1 --offthreadvideo-cache-size-in-bytes=150000000 --x264-preset=veryfast
```

[Remotion licence](https://www.remotion.dev/license)

