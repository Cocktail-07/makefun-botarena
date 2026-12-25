# Build log — BotArena
- 2026-12-26 ~01:21 Beijing: an earlier Muse subagent built a robot-shooter
  arena (botarena/index.html). On packaging, the official brief was checked:
  the bounty actually specifies sealed-bid delivery orders, 4+ reference
  bots, 5 screens and screenshots — the shooter did NOT match and was not used.
- 2026-12-26 ~01:26 Beijing: a Muse subagent wrote this sealed-bid app from
  scratch (game/index.html) and packaged the kit; engine/main.ts tested locally.
- Missing: 3–4 real screenshots, transcript bundle + makefun-run.json.
## Transcripts — what is missing (not faked)
make.fun requires a transcript bundle (.tar.gz) made by the kit CLI
(`node cli/makefun.mjs bundle`) from the actual agent session logs that built
this entry, plus a run record (makefun-run.json: opening prompt verbatim,
harness/model setup, instruction files / system prompt status). This package
contains NO bundle and NO makefun-run.json: the build sessions were Muse
subagent sessions whose raw session files were not available to the packager,
and reconstructing them from memory is prohibited by the rules. Before
submitting, the entrant must either (a) bundle the real session logs with the
kit CLI, or (b) hand over session exports in the documented format (labelled
"Handed over"; where handed_over_places is none, such entries rank but take
no paid place). BUILD_LOG.md is a human summary only — it is not a transcript.
