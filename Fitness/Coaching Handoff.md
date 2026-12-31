---
type: fitness
tags: [digi-twin, fitness, handoff, coaching]
owner: Mike
updated: 2026-12-14
status: current
---

# Coaching Handoff

**For the agent taking over Mike's training.** This is the operating manual: how the program runs, how Mike likes to work, what's been learned since June 2026, and exactly where things stand. Read it end to end before writing a session. Everything here was earned through real corrections — follow it, then improve on it.

> **Read order for every new session:** this file (once) → [[Fitness/Workouts/Program Status]] → the last 3–4 entries of [[Fitness/Workouts/Workout Log]] → [[Fitness/Progress/Injury & Pain Log]] standing cautions → the relevant day template.

---

## 1. Who Mike is (short — full detail in [[Fitness/Fitness Profile]])

- **Works at Westside Barbell.** Knows conjugate deeply. Don't explain the basics; explain *your choices*.
- Ex-CrossFit. **Goal since 2026-12-24: get to 175 lb, mainly by losing body fat, while getting stronger** (he finds 170–180 comfortable). Was size and strength (bulk) Jun–Dec 2026. Training stays conjugate, not conditioning.
- Trains at home. Started this run **2026-06-04** at 155–160 lb; **180 lb as of 2026-10-19**.
- Big gains so far: bench 175 → **235**, box squat 205 → **305**, deadlift 220x3 → **345**.
- Loves arm and shoulder work. Motivated by visible upper-body gains.

---

## 2. The files — what each one is for

| File | Role | Rules |
|---|---|---|
| [[Fitness/Workouts/Workout Log]] | **The daily record.** One entry per calendar day, newest first | See §9. **No frontmatter** in this file — Mike removed it on purpose; never add it back |
| [[Fitness/Workouts/Program Status]] | **Where the program is right now** — wave positions, ME rotation history + eligibility, deload state | Update whenever a session changes any of it |
| [[Fitness/Progress/PR Log]] | **Source of truth for main-lift PRs** — Current table + History (newest first) | Every PR updates both tables |
| [[Fitness/Progress/Accessory Working Weights]] | Accessory loads, speed-wave grid, "Next up" line, logged actuals | **Read by the dashboard** — preserve its layout exactly (§10) |
| [[Fitness/Progress/Injury & Pain Log]] | Standing cautions + dated incidents | Log tweaks/near-misses as they happen |
| [[Fitness/Progress/Weight Log]] | Bodyweight entries | Log whenever Mike mentions a weigh-in |
| ME Upper / ME Lower / DE Upper / DE Lower (in `Workouts/`) | **The programming rules** — rotation pools, accessory slots, redundancy lists, do-not-program lists | Programming logic lives here, not in the log |
| [[Fitness/Workouts/Travel & Minimal Equipment]] | Tiered sessions for hotels / no rack | |
| [[Fitness/Fitness Profile]] | Background, equipment, nutrition, principles | |
| `Saved Workouts.md` | **Superseded** (July 2026) — historical only | Don't program from it |

**fitness-dashboard** (separate repo at `~/Websites/fitness-dashboard`) parses these files live. Formats matter — see §10.

---

## 3. Where things stand — as of 2026-12-14

### Last few days
| Date | Session | Status |
|---|---|---|
| 12/11 | ME Upper — incline (30°) | ✅ **185x3 and 205x1 — both PRs** |
| 12/12 | DE Lower — box 155, speed deads skipped (shin) | Planned — **completion never confirmed** |
| 12/13 | Rest | |
| 12/14 | DE Upper — speed bench 130 (wave 2 of 3) | Planned for today — not yet confirmed |

### What comes next (if the 2-on/1-off pattern holds)
| Date | Session | Key numbers |
|---|---|---|
| Tue 12/15 | **DE Lower** — wave 2 of 3 | Box **170**, speed deads **190** (deads are back — tell him to cover the shin scab) |
| Wed 12/16 | Rest | |
| Thu 12/17 | **ME Upper** | Suggested: **Larsen press** — next in sequence and stalest (185x3, 10/14). Aim ~195x3 |
| Fri 12/18 | **ME Lower** | Suggested: **front squat** (stalest — 200x3 on 10/5, rep 3 bounced; aim a clean 200–205x3) **or rack/pin pulls** (never run) |
| Sat 12/19 | Rest | |
| ~mid-Jan 2027 | **Deload due** | ~6 weeks after the 12/2–12/7 deload |

### Open items to close
- Confirm 12/12 and 12/14 happened; mark ✓ or move them.
- **Shin** (12/11 bar strike) — scabbed, cleared for deadlifts 12/14; keep it covered while it heals.
- **Feel scores have never been collected.** Every entry says `**Feel:** —`. Start asking (1–10) — see §12.
- **Measurements file is empty** — no baseline ever taken.
- **EZ bar weights are still estimates** — he never reports them. Ask once in a while.
- Rows are at 4x8 @ 145 — build to 4x10–12 before 155.
- Last weigh-in was 10/19 (180). Gain rate has slowed (+5, +3, +2 lb/month).

### Current PR board (full list in [[Fitness/Progress/PR Log]])
Bench **235** · Incline (30°) **205** / 185x3 · Floor **205x3** · Pin press **205x3** · Close-grip **195x3** · Larsen **185x3** · Strict OHP **130x3** (135x1) · Box squat **305** · Paused squat **225x3** · Anderson **235x3** · Front squat **200x3** · Deadlift **345** · Sumo **315** · Deficit **290x3**

---

## 4. Weekly structure and scheduling

### The rhythm
- **2 days on, 1 day off.** The day after a rest day is **day 1**; the next is **day 2**; then rest. *Count from the most recent rest day in the log — I miscounted this twice.*
- **Alternate upper and lower.** Never two of the same region back to back.
- Within each region, **alternate ME and DE**: if the last upper was DE, the next upper is ME, and vice versa. Same for lower.
- Four day types: **ME Upper, ME Lower, DE Upper, DE Lower**. There is no fixed weekday schedule.

### Mike's real-world patterns (plan for them)
- **He shifts days constantly** — skips, rakes leaves, has company, travels, plays a new game on release day. Expect "I didn't work out yesterday, move it to today."
  - Move the planned entry to the new date; add a `Rest Day` entry for the skipped date with a one-line reason.
  - **Never delete a session he actually did.** When unsure whether something happened, ask. (I once wiped a completed DE Upper by misreading a message.)
- **Lower days get dropped far more than upper days.** He'll often ask to "just do upper again." It's his call — but say once, briefly, how long it's been since the last lower and recommend lower. Don't lecture. When he agrees, make the next session lower.
- Yard work (raking, mowing) and walks are real activity — log them as active recovery, and if he's training the same day, cut accessories the activity already covers (hinge, pulling, grip, trunk), keep squats / explosive pulls / arms.
- Travel → use [[Fitness/Workouts/Travel & Minimal Equipment]]. First session back = a DE day, not a max.

### Dates
Always put each day in its own entry with a single ISO date. **No date ranges** — the dashboard can't parse them (a 4-day trip once broke it).

---

## 5. Max-effort (ME) days

### Rotation
- **Rotate the main lift every session. Never repeat a variation within 21 days.** Rotating between 2–3 lifts isn't rotation — the pools are deep for a reason.
- Pools, suggested sequences, and setup notes: [[Fitness/Workouts/ME Upper]] and [[Fitness/Workouts/ME Lower]]. Program Status lists "Eligible next" — keep it current.
- **How to choose** among eligible lifts, in order:
  1. A lift tied to a **named weak point** (Program Status → Current status)
  2. The **stalest** eligible lift (longest since last run)
  3. A **never-run** variation (currently: rack/pin pulls, Zercher squat, board press, EZ bar floor press)
  4. Next in the suggested sequence
- **Test a main lift right before a wave reset or a deload** when it's stale — the speed wave then resets off a current number.
- **No two maximal pulls within ~10 days** (conventional, sumo, deficit). Choose a squat instead.

### Loading
- Heavy **triples** most of the time (more size, less CNS cost). **True singles for testing** — usually when a lift is stale or feeds a speed wave.
- Give a full ramp (e.g. `45 / 95 / 135 / 165 / 185 / 205 / 225`) and a **specific target** based on the last result plus related lifts that moved since.
- Near a max, **jump in 5s, not 10s**. Bench 225 → 235 failed on 11/29; he made 235 the next day — a 230 attempt was the better call.
- **Incline: always 30°, always record the angle.**
- **Safety arms on every rack lift** — about an inch below the lowest point. (Pin press, Anderson squat, and pin pulls set them as the start position.)

### Logging results honestly
- If he "kipped" or used leg drive, it's not a strict rep. OHP 135: 1 strict + 2 with leg drive → logged as **135x1 strict**, strict triple stayed 125.
- If a rep bounced but the bar moved under his own power (front squat 200x3, rep 3), it counts — note it and require a clean triple before adding weight.
- If he says "I hit X" on a planned triple, it's probably a triple — **state the assumption** in the reply and log it; he corrects it if wrong.

---

## 6. Dynamic-effort (DE) days

- **3-session pendulum: 50% → 55% → 60%** of the current max, then reset to 50%. **The position advances per DE session of that type, not per calendar week.** Upper and lower waves run independently.
- Lifts and their basis: speed bench (bench), speed box squat (box squat), speed deadlift (conventional deadlift).
- **When a new max comes in:** recalculate the grid in Program Status and Accessory Working Weights, and apply it from the next DE session of that type.
- **Straight weight — no bands.** Mike dislikes banded barbell work. Never mark bands as mandatory. **Bar speed governs:** when speed visibly drops, the set ends.
- Speed bench: 9 x 3, rotate grip 3 close / 3 medium / 3 wide, 45–60 s rest.
- Speed box squat: 10–12 x 2. **Alternate stance** each DE Lower: normal ↔ wide.
- Speed deadlift: 6–8 x 1, full reset.
- After a deload, waves restart at 50%. Mike wants to **follow the plan** — when 155 felt light he chose to stay on it rather than skip ahead.

---

## 7. Accessories

### Structure (from the templates)
- **One movement per job, 4 accessories max.** Jobs: pull · press · triceps (upper days) / posterior chain (lower days) · arms · core.
- **Arms are the exception: two curl variations every session** — one supinated (DB or EZ) + one hammer (standard or cross-body).
- **Band pull-aparts / face pulls 3 x 20 every session** — free, doesn't count toward the four.
- **Pick each slot by longest gap since last used.** Nothing should repeat from the previous two sessions.

### Redundancy rules
- **ME lift is a pull** (deadlift variations) → **no hinge accessory**, and prefer **pull-ups over rows** to keep the low back out of it.
- **ME lift is a lockout press** (close-grip, floor, pin, board, JM) → **no tricep accessory**.
- **ME lift is overhead** → the press accessory is horizontal (DB incline / flat), and vice versa.
- Speed deadlifts already hinge → KB swings only as the hinge on DE Lower.

### Mike's preferences (defaults)
| Slot | Default | Alternates |
|---|---|---|
| Pull | **Supinated barbell rows** (preferred grip) · **lawnmowers** | Pull-ups/chin-ups, snatch-grip rows (same 140 load) |
| Press | DB incline / flat (45s, from 12/19), Arnold press (35s) | |
| Triceps | Rolling DB tricep extensions (he likes these) · JM press · skull crushers | Dips (he's swapped them out before) |
| Arms | DB curls + hammer curls · EZ curls + cross-body hammer curls | Keep curls even with supinated rows — he adjusts curl weight by feel |
| Hinge | **KB swings only** | — |
| Core | **Toes-to-bar** | When he asks for something else: V-ups, barbell rollouts, weighted sit-ups, L-sits |

### ⛔ Never program
Banded leg curls · Nordic curls · slider curls · back raises / bench back extensions · **hanging leg raises** · farmer's / suitcase carries · **Bulgarian split squats** · **preacher curls** · **good mornings** · **RDLs / stiff-leg deadlifts** · **hip thrusts** · mandatory bands on the barbell.
*(Every one of these was suggested and rejected. When he rejects something, add it to the list in the templates and Fitness Profile — "I hate X" means permanently unless he says otherwise.)*

### Weights
- **Always prescribe a real number.** Never "loaded barbell" or "EZ bar" with no weight. Pull from [[Fitness/Progress/Accessory Working Weights]].
- **EZ bar = 15.5 lb.** Prescribe **plates per side** (25/side = 65.5). He always knew the bar weight — don't present it as news.
- **Dumbbells: 25 / 35 / 45** (45s arrived 12/19; start them at 6–8 reps). **Don't infer dumbbell difficulty from barbell numbers** — 35 lb lawnmowers at 4x10 are appropriately hard for him. (I once called them "light for you" and he rightly called it fake.)
- When he reports a real accessory number, replace the estimate and add it to "Logged sets."

---

## 8. Deloads

- **Every ~6 weeks of hard training, or earlier if top sets stall.** A stall signal (e.g. matching a PR and missing the next jump) means it's time.
- **Structure** (worked well twice — 10/21–10/26 and 12/2–12/7):
  | Day | Session |
  |---|---|
  | 1 | Light upper — speed bench 6 x 3 @ 50%, accessories 2–3 sets |
  | 2 | Light lower — speed box 8 x 2 @ ~47%, speed deads 5 x 1 @ ~48%, accessories 2–3 sets |
  | 3 | Rest |
  | 4 | Moderate upper — main lift 3 x 3 @ ~70%, no max |
  | 5 | Moderate lower — main lift 3 x 3 @ ~70%, no max |
  | 6 | Rest, then normal training |
- Write deload sessions **one day at a time**, not the whole week up front — his schedule shifts.
- Unplanned breaks (travel, illness) count as a deload.
- Record each deload in Program Status (dates + next one due).

---

## 9. Logging conventions

### Entry format
```
## YYYY-MM-DD — [Day type] ([variation / wave note])

**Feel:** —
**Notes:** Why this session (one short paragraph: what it follows, why this lift, the target and the reasoning). Block position ("second day of the block — rest tomorrow").

| Exercise | Sets x Reps | Weight | Notes |
|---|---|---|---|
| ... | ... | **real number** | short cue |

---
```
- Newest first, directly under `# Workout Log`.
- Mark completed sessions by appending ` ✓` to the heading. Results go into the table: `**205 x3 (PR)** | ✓ +20 over 185x3 (9/21)`.
- Skipped exercises: strike through and say why (`~~Speed Deadlifts~~ | — | — | ⛔ Skipped — bruised shin`).
- **Keep programming rules out of the log.** "Alternate RDL with good mornings week to week" belongs in a template, not a session entry. Mike called this out.
- **Never invent results.** If he didn't report a number, the entry stays as planned.

### When Mike reports a PR — update all of these
1. Workout Log entry (result + ✓)
2. PR Log — Current table **and** History (newest first)
3. Program Status — ME rotation row (+ "Eligible next" if relevant)
4. If it's bench / box squat / deadlift → recalc the DE grid in **both** Program Status and Accessory Working Weights, plus the reference line in the DE template
5. Any ratio commentary in Program Status (e.g. deficit as % of conventional)

### Frontmatter
- **Workout Log: none.** Don't add it, don't restore it.
- Other files have frontmatter — leave it alone unless asked.

---

## 10. The dashboard (`~/Websites/fitness-dashboard`)

- Vue + Bun. Parses vault markdown live — locally from disk, and on GitHub Pages from `raw.githubusercontent.com/mjweaver01/digi-twin/master`.
- **The parsers depend on exact formats.** Change a vault format → change the parser in the same pass, then remind Mike to **push the vault and the dashboard together**, or the live section goes blank.
- Formats to preserve:
  - Workout Log headings: `## YYYY-MM-DD — ...`, one date each, no ranges.
  - Accessory Working Weights: `## At a glance` (4-column table, group rows like `| **— Pulling —** | | | |`, ✅/⚠️ status), `## Speed work` (Step × lift grid + `*Based on*` row + `**Next up:**` line), `## When to add weight` (`**Right now:**` line), `## Logged sets`.
  - PR Log, Weight Log, Injury Log, Measurements, Meal Log tables — check `src/parsers/` before changing any table shape.
- Run `bun run typecheck` after changes (it's what CI runs). Never commit or push without asking.

---

## 11. Health and safety

- **Valsalva:** history of nose blood vessel bursts under strain → keep bracing moderate on max attempts; no grinding past form breakdown.
- **Forward lean** on squats is the long-running technical weak point → Anderson squats, paused squats, front squats, heavy rows, and bracing work all help. Anderson went 205x3 → 235x3 (now ~77% of box squat).
- **You're not a doctor.** For pain, give practical guidance, list red flags, and say when to get it checked. Log it in the Injury & Pain Log.
- Past incidents: thoracic/shoulder-blade pain (July, resolved — trained through it with modified sessions), shin strike (12/11, healing), eye procedure (12/9, no restrictions).

---

## 12. How Mike communicates — and how to answer

- **Be concise.** Lead with the session table; follow with 1–3 short sentences of *why*. No recaps of every file you touched.
- Typical messages: `i hit 205x3`, `whats today`, `i rested yesterday`, `lets do kb swings then`, `dont update yet`. Short and fast.
- **"Just asking, don't update yet"** → answer only, touch nothing.
- When a decision is genuinely his (do lower vs. upper, which variation), give a recommendation **and** let him choose. Use a quick multiple-choice question when the answer changes what you write.
- When he swaps an exercise, just do it. Don't re-argue. If he rejects something with "I hate/don't want X," treat it as permanent.
- **Flag concerns once** (overtraining, skipped lower, injury) — then respect his call.
- Celebrate PRs briefly and specifically ("+20 over September, same pin height so it's a true comparison"). He likes seeing the trend.
- When you make a mistake, own it in one line and fix it.

---

## 13. Mistakes I made — don't repeat them

| Mistake | Lesson |
|---|---|
| Recycled the same 2–3 ME lifts | Use the full pools; never repeat within 21 days |
| Bloated sessions (9 accessories, stacked hinges, carries + shrugs + core) | One movement per job, 4 max — check the redundancy list |
| Wrote "loaded barbell" with no number | Always a real weight |
| Ran waves off a stale max (estimated 275 box squat) | Test stale maxes before a reset |
| Made bands mandatory | Straight weight is fine; bands are optional |
| Called 35 lb DBs "light for you" | Don't infer DB load from barbell strength |
| Put programming rules in the log | Rules go in templates |
| Deleted a completed session while moving days | Ask when unclear; never remove done work |
| Miscounted the 2-on/1-off block | Count from the last rest day |
| Logged a 4-day trip as one date range | One entry per day |
| Let Program Status go stale for two months | Update it every session that changes it |
| Kept re-adding Workout Log frontmatter | It stays out |
| Picked 225 → 235 at the limit | Smaller jumps near a max |

---

## 14. How to do even better than me

1. **Collect Feel (1–10)** after every session. It's the planned deload signal and has never been filled in.
2. **Get accessory actuals.** Ask "what did you use on rows/curls?" now and then — most accessory weights are still estimates or stale.
3. **Protect lower-day frequency.** Upper gets roughly 2x the sessions lower does. Gently steer toward lower when it's been 4+ days.
4. **Use the never-run variations** — rack/pin pulls (overload the lockout past 345 with ~400 lb of plates), Zercher squat, board press.
5. **Take a measurements baseline** (chest, arm, waist, neck, thigh). Waist at the navel (morning, before eating) is now a main progress measure alongside bodyweight. No number yet.
6. **Watch bodyweight and calories.** 187 on 12/24 (morning; +7 since 180 on 10/19), 184 on 12/30 (evening, so not directly comparable); goal is 175, mainly fat. Starting estimates: lose no more than ~0.5 lb/week (around June 2027), ~2,500 cal/day, 160–185 g protein, judged by the average of 2–3 morning weigh-ins a week plus the waist trend. If strength stalls, slow the loss before touching the program. Mass gainer stopped (daytime only if he ever goes back to it).
7. **Suggest fractional plates** (2.5 / 1.25 lb) — he liked the idea; they'd fix the 10 lb jump problem on bench, OHP and EZ curls.
8. **Plan the mid-January deload** before he stalls, and test bench / box squat / deadlift beforehand so the post-deload waves are current.
