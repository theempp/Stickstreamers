# Production feedback

Read the [playbook](playbook.md) before work. At the start of a new episode, retrieve the previous reviews and experiments that bear on the current scene or question.

1. After substantive feedback, record one review for the episode version. Preserve the user's wording where available and distinguish it from observations by the editor. Include time or frame range, screen, and the requested change in each applicable note.
2. Apply explicit standing decisions to the playbook in the same turn. Resolve contradictions using the latest explicit decision. Cite its origin. Keep episode-specific direction in the review and leave ambiguous preferences open.
3. When a change could generalize, log an experiment with the baseline, the change, and its outcome. Compare the same scene with other variables fixed where practical. Mark missing device checks or results as pending. Use analytics when available and record the conditions of the comparison.
4. On the next review, record what improved and what is still pending. When a pattern is supported, propose the specific playbook change for the user's decision. Each record is immutable. Write a new ID for a revision or experiment outcome and link it to the earlier record.

From `my-film/`, run `npm run feedback -- path/to/record.json`. The command validates the record and saves it under `workflow/episodes/<episode>/reviews/` or `workflow/experiments/`. Use unique lowercase IDs with letters, digits, and hyphens. Reusing an ID cannot replace its original record.

Example review

```json
{
  "kind": "review",
  "id": "rough-cut-01",
  "episode": "channel-introduction",
  "version": "rough cut 1",
  "notes": [
    {
      "origin": "editor",
      "time": "00:04–00:07",
      "screen": "phone simulation",
      "feedback": "The subtitle overlaps the gesture.",
      "action": "Raise the subtitle by one line and check phone and TV."
    }
  ]
}
```

Example experiment

```json
{
  "kind": "experiment",
  "id": "intro-caption-placement-01",
  "episode": "channel-introduction",
  "baseline": "Rough cut 1, 00:04–00:07",
  "change": "Raise the caption one line. Keep picture and audio fixed.",
  "result": "Pending physical TV and phone playback."
}
```
