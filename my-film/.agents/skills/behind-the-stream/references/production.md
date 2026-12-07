# Production and review

## Source and radio edit

Use the strongest primary source available. Record the full source URL or local filename, speaker, absolute VOD in/out, any extracted file's offset, edit in/out, and exact dialogue. For host context, put each material claim next to the dated evidence that supports it. Log whether the picture, audio, transcript or reporting was actually inspected, and note any unresolved wording, chronology, or reuse status. Keep quotes traceable to the recording and check auto-captions by listening. Keep independent reporting and first-party accounts attributable when they support different parts of a claim.

| Source and time | What the evidence supports | Edit use |
| --- | --- | --- |
| URL or file, source in/out, speaker | Exact source line or action, access and confidence | Edit in/out in seconds and frames, and story function |
| Source and date for context | Verifiable claim and unresolved detail | Narrator wording, attribution, and where it belongs in the chronology |

Mark the opening question, the turn, the payoff and any reaction that changes the meaning. At the first host handoff, orient a viewer unfamiliar with the streamer. Give an out-of-order passage an audible or visible time cue at the switch. Keep host summaries out of moments where the source words already do the job. Cut source audio for sense and cadence. Keep breaths and interruptions where they carry the performance. Record the source and host buses separately from room tone, Foley and score so the mix can be audited against the radio edit.

If a reference URL fails, open its normal watch page in a supported browser. For visual timing, pause or frame-step the player and record player time, what changes, and what the viewer learns. Write down whether a word was read in a burned-in caption, supplied by a transcript, or heard directly. Frame coincidence can verify that text and an effect were visible together. A waveform can confirm signal placement or a transient. Use audio playback for spoken words, syllable contacts, timing by ear, effects and intelligibility. Mark machine recognition or estimated alignment as provisional evidence.

## Shot design and Remotion

| For each shot | Record the decision |
| --- | --- |
| Edit range and job | Shot start frame, incoming edit, and the new information or reaction it buys |
| Staging and camera | Portrait composition, subject and eyeline, screen direction, foreground/midground/background, and the target of any move |
| Performance | Still pose, gaze target, head/body follow-through, hand or foot contact, listener reaction, hold and release |
| Props and practical light | Who handles each important object, where it gets introduced and paid off, visible source or spill direction, and what the light reveals |
| Dialogue, captions and effect | Exact cue or hold, speaker, caption placement, key mouth and contact frames, transient or deliberate quiet, and how each change serves the beat |

Start with neutral and signature poses at couch distance and handheld size. Choose face proportions, brow/lid behavior, hair silhouette, clothing and posture from the specific person and scene. Pick a recognizable gesture from the footage. Use the house palette and shape language, then let the photographed location motivate practical color and contrast. A car's headlights can mark an approach, the door can occlude a reveal, and a tattoo only earns an insert once somebody needs to see it. Let the viewer read the target of a look before asking them to read an overlay. In a desk scene, an alert, chat tile or prop earns its own shot when it changes the information available to the audience.

- Build on `StickFigure`, `StickFigureLook`, `StickFigurePose` and `ArmPose` in `src/behind-the-stream/rig.tsx`. The face and hair each have front, three-quarter and side paths. Keep path command and numeric coordinate layouts compatible across each set so interpolation works. Check eyes, silhouette and hand/prop continuity in the actual crop.
- Time the eyes before a deliberate head or body turn when the source supports anticipation. Stage the listener's reaction independently. Board readable pose changes, contact and recovery. Mark salient closed, open and rounded mouth shapes by ear using `mouthOpen` and `mouthRound` where possible.
- Set light, props and camera in layers. Use local frame time for the active shot and composition frame time for shared audio, captions and other global cues. Keep shot starts on authored frames and derive each duration from the next start. Use the same frame rounding throughout the composition.
- Keep captions for speech and overlays for story objects or information. Hand-time important phrases and preserve speaker distinction. Frame the speaker, the target of their action and the caption together at the delivery size. Use short semantic lines, consistent safe clearance from platform controls, enough reading time, stable placement and solid contrast through moving backgrounds and effects. Check the last word of each line, especially a one-word wrap, and check the first/last visible frame of speaker handoffs.

## Review the export

Play the same export and timestamped beat at normal speed on both screens. On TV, preserve the portrait frame inside the widescreen player and watch from the usual couch distance. Check whether the gaze change, active hand, story prop and caption register before the cut. On phone, watch at handheld size with Shorts controls visible and check clearance around the caption, face and gesture. Listen for the streamer-to-narrator handoff through each device's speakers, then replay muted. Record the result for each screen and recheck both after a fix. If using a simulated player, record its dimensions and label the physical-device check pending.

| Check | What to look for |
| --- | --- |
| Composition | Can a stranger identify the subject, target, place and change within the intended time? Are face, active hand, practical light and important props readable at couch distance and handheld size? Does the cut maintain geography or intentionally reset it? |
| Performance | Track gaze, blink, mouth rest and release, head/body lag, foot or hand contact, and the listener's reaction. Inspect adjacent frames where the action changes. |
| Dialogue and sound | Compare the extracted VOD and export by ear. Check exact words, speaker ownership, breath room, host handoff, intelligibility through TV and phone speakers at ordinary volume, and leading or trailing effects that compete with consonants. Record artifact or tool limitations. |
| TV and phone captions | Check wording and timing against the source and narrator separately. On each screen at its usual viewing distance, check reading time, hard-to-read wraps, line stability, glyphs, speaker cues, early reveals and collisions with faces, hands, overlays and app UI. Sample peak motion, bright frames and both sides of relevant cuts. |
| Cut and effect | Pair the last frame of the old shot with the first of the new. Confirm renderer timing in `Episode.tsx` or the episode's equivalent. A hard cut can coincide with a flash or overlay. Call a dissolve only when two shots actually overlap and blend. Where picture and mix cues are available, compare effect onset with the function it serves. |

Record a specific observed defect and its frame range, pick the change with the largest visible impact, render a revision and compare the same frames and audio windows. A caption-only change should keep the performance, framing, and mix fixed for the comparison. Record what improved, any tradeoff, and what remains open. Use metrics such as cue duration or frame gap to answer a specific review question. Treat automated scene detection as a locator for manual inspection.
