# Life Engine View & UX Design Discovery v0.1

Status: DESIGN ONLY — implementation not authorized
Priority: P1
Repository: rYomaT/Life-Engine
Author: Dora (for Gress review and Ryoma decision)
Date: 2026-12-05

Plain-language summary: Life Engine should feel like a calm home base for a
changing human, not a database admin panel. Open it and within five seconds
you know: where you are, what matters today, what is blocked, what needs
your decision, what your agents have prepared, and what changed since last
time. Everything else is one tap away, never in your face.

---

## 0. Confirmed requirements vs proposals

Confirmed (from Notion "Life Engine Dev" philosophy, agreed with Gress
2026-12-05, and Ryoma's recorded preferences):

- Life Engine is a place to find, grow, and deepen interests; AI pushes
  interests toward near-realization. "Humans move emotion; they move
  themselves only when moved."
- Humans change and forget; AI remembers, reconnects, and prepares
  low-friction resume. Never bind the user to past goals.
- Structure: Interest -> Purpose -> Means -> Project -> Action,
  many-to-many and cyclic. Importance and priority are distinct.
- Core loop: Capture / Connect / Triage / Resurface / Resume / Revise.
- Event = purpose + means + expected effect. Practice is an event category.
- One shared skeleton across fields; only labels/display change per field
  (band -> setlist -> song in music; team -> program -> task elsewhere).
- Sharing is scoped by relationship; invitation-only for now.
- Mobile-first reality: Ryoma checks on his phone (~390px). Desktop layout
  preferences exist for the player (comments right, library below).
- Approval boundaries: agents prepare; Ryoma decides. Nothing executes,
  pushes, or deploys without his explicit go-ahead.

Proposals (this document): view map, dashboard layout, IA, roadmap.
Assumptions are marked [ASSUMPTION] and collected as open questions.

---

## 1. Existing implementation inventory

### 1.1 GitHub rYomaT/Life-Engine (read-only inspection 2026-12-05)

Branches:
- main @ 4b848429 — contains only README.md (182 bytes). No UI code.
- implementation/step-1-foundation @ 674f8b2c — Step 1 Foundation,
  complete, 15/15 local tests.
- implementation/step-2-approval-store @ c1f2fa5 — Step 2 Approval Store,
  11/11 tests; refactor/integration/deployment NOT authorized.
- review/phase-2a-source-2026-12-06 @ e9b0fc6a — operational-ledger
  review source (ledger-tool.mjs, tests/run.mjs, README.md), 56/56 tests.

Conclusion: the repository currently holds technical foundation work only.
There is no Dashboard, prototype UI, navigation, or view code to reuse or
discard. That is not a gap to apologize for; it means the View system can
be designed cleanly on top of the foundation instead of retrofitted.

### 1.2 Adjacent existing work (reusable patterns, not code)

- Time L∞per (friends' guitar looper, GitHub rYomaT/Looper-Player + Space):
  mature mobile UX patterns proven with Ryoma — sticky mode bar (4 modes),
  sticky bottom control bar, docked mini-player, in-place editing inside
  the tapped card, settings with table of contents + sticky headings,
  localStorage auto-save/restore, sample data that merges without
  duplicates. These are the strongest UX precedents Life Engine has.
- Integrated guitar dashboard/player Space: band -> setlist -> song model,
  events calendar, practice tab, six-step first-time guide, sharing scopes.
  This is the living prototype of the "one skeleton, many labels" idea.
- Notion "Life Engine Dev": philosophy and long-term memory, ~433k chars.
  Strength: rich. Risk: single page, no schema, single point of failure.
- Agent infrastructure: Gress (ChatGPT) briefs/reviews, Dora implements,
  Ryoma decides; GitHub = source of truth, Notion = shared context;
  approval workflow design complete (Rev 7), Step 0 transport blocked;
  operational ledger Phase 2A implemented locally (56 tests).

### 1.3 Gaps and inconsistencies

- No shared data model yet for Interest/Purpose/Means/Project/Action;
  Shared Brain v0.1 questions open (universal identity, relationships as
  first-class records, AI connections as suggestions until confirmed).
- No resume surface: "where was I?" is answered today by chat history and
  Notion, both high-friction.
- No agent-ready queue UI: approvals happen in chat cards, one at a time,
  with no overview of what agents prepared or await.
- Music UX is deep; other life domains have no surface at all. Risk of
  Life Engine becoming "the guitar app plus notes" if views are not
  designed domain-neutral from the start.

Nothing existing should be discarded. Time L∞per stays a standalone
friends-facing product and first proof; the dashboard patterns graduate
into Life Engine views.

---

## 2. Proposed View map

Design rule: fewer screens, deeper cards. Eight candidate views collapse
to five primary surfaces plus two cross-cutting layers. [PROPOSAL]

Primary navigation (mobile bottom bar / desktop left rail):
1. Home
2. Interests (Life & Philosophy + Knowledge & Ideas merged)
3. Projects (Projects & Tasks + Music & Creative as a project type)
4. People
5. Agents

Cross-cutting layers (not screens): Search, Capture.

### 2.1 Home / Overview
- Purpose: answer "where am I, what matters, what's next" in 5 seconds.
- Shows: today strip, resume card, attention queue, agent-ready items,
  changed-since-last-visit digest (Section 3).
- Actions: resume, approve/decline, capture, jump to any view.
- Relations: every card deep-links into its owning view; Home owns no data.
- Immediate: the five answers. On demand: weekly/monthly reflection.

### 2.2 Interests (Life & Philosophy + Knowledge & Ideas)
- Purpose: the interest lifecycle — find, grow, deepen, pause, revive.
- Shows: interest frames as cards with temperature (hot/warm/cooling/
  dormant), linked purposes, last touch, "why this matters" one-liner.
  Example: "Guitar practice systems" (hot), "Web design career" (warm),
  "Crypto migration" (cooling, nearly done).
- Actions: capture a spark, promote interest-frame to main item (reversible,
  not execution), pause without guilt, merge/split [needs identity rules].
- Relations: interests feed Projects; knowledge notes attach to interests,
  not to a separate wiki silo.
- Immediate: hot + recently resurfaced. On demand: dormant archive,
  philosophy statements, idea backlog.

Why merged: philosophy and ideas are both "what pulls me and why."
Splitting them creates two half-empty screens. [PROPOSAL]

### 2.3 Projects (Projects & Tasks + Music & Creative Work)
- Purpose: means in motion. A project is purpose + means + expected effect.
- Shows: project cards with state (progressing/blocked/waiting/paused),
  next action, owner (Ryoma/Gress/Dora), last evidence of progress.
  Music projects embed Time L∞per surfaces (setlists, loops, practice)
  rather than re-implementing them.
- Actions: start/resume session, add event/practice, unblock (decide,
  delegate, drop), close with a one-line outcome.
- Relations: each project links up to interest(s), sideways to people and
  knowledge, down to actions/events.
- Immediate: blocked + today's next actions. On demand: full task lists,
  history, templates (loop-set/setlist templates already exist).

### 2.4 People & Relationships
- Purpose: who matters, in what scope, and what is shared with whom.
- Shows: person cards (Michiko, Minita, Gress, band members), relationship
  scope, shared items, last contact, open threads (e.g., "Minita: seminar
  pricing — replied 12/05").
- Actions: message draft via agent, share an event+setlist, adjust scope.
- Relations: people attach to projects/events; sharing scope is a property
  of the relationship, enforced everywhere.
- Immediate: open threads needing reply. On demand: full history.

### 2.5 AI Agent Workspace
- Purpose: what agents prepared, what awaits approval, what they did.
- Shows: approval queue (exact payload, one tap approve/decline), agent
  activity log in plain language, capability notes, cost/usage summary
  (allowance-relative, USD $0 policy visible).
- Actions: approve/decline, ask Gress/Dora, pause an agent, review evidence
  (commit SHA, test counts) without leaving the card.
- Relations: approvals unblock Projects; agent output lands in Interests/
  Knowledge as suggestions until confirmed.
- Immediate: pending approvals count + oldest waiting. On demand: logs,
  protocols, audit trail.

### 2.6 Search and Capture (layers)
- Capture: one button everywhere; voice/text/photo/link; lands in an inbox
  triaged later. Capture must never demand classification up front —
  interest jumps are captured without suppressing the new or losing the old.
- Search: one box, all domains, filters by view/type/person; results show
  why they matched (relationship path), not just titles.

---

## 3. Dashboard (Home) wireframe description

Mobile (390px), top to bottom:

[Header] Life Engine · Sat Dec 5 · capture (+) button
[Resume card] "Pick up: Phase 2A ledger — Correction 8 pushed e9b0fc6a,
  awaiting Gress review. Next: his verdict, then your push decision."
  [Resume] [Later]
[Today] Hoera tomorrow 9:00 · wake 7:15 set · 2 approvals waiting
[Attention] Blocked: Step 0 transport (needs your decision) ·
  Waiting: Gress review · Cooling: job-search digest due this week
[Agent-ready] Dora prepared: UX proposal v0.1 [Review] ·
  Gress prepared: Gate A decisions [Open]
[Changed since last visit] 3 items: Minita replied · commit e9b0fc6a ·
  Time L∞per save-fix live
[Interests pulse] Hot: Life Engine, Guitar systems · Resurfaced: Web design
[Bottom bar] Home · Interests · Projects · People · Agents

Desktop: three columns — left rail navigation + interests pulse; center
resume/today/attention; right agent-ready + changed digest. Same cards,
same order of importance, wider breathing room. No desktop-only features.

How it answers the six questions:
- Where am I now? Resume card + interests pulse.
- What matters today? Today strip (calendar + deadlines + due digests).
- Progressing or blocked? Attention section, state-colored project chips.
- Needs my attention? Approvals + decisions, oldest first, count badge.
- What can agents prepare/execute? Agent-ready queue with exact payloads.
- What changed? Digest since last visit, dismissible, never a feed.

Anti-patterns avoided: no infinite scroll, no red-badge anxiety beyond
real approvals, no charts without a decision attached.

---

## 4. Information Architecture

```
                 ┌────────────────────────────────────────┐
                 │  SHARED DATA MODEL (one skeleton)      │
                 │  Interest ─ Purpose ─ Means ─ Project  │
                 │      │          │         │       │    │
                 │      └──── Action / Event ────────┘    │
                 │  Person ── scope ── shared items       │
                 │  Note/Knowledge ── attaches anywhere   │
                 │  AgentTask ── approval ── evidence     │
                 │  Relationships: typed, first-class,    │
                 │  with provenance + revision + scope    │
                 └───────────────┬────────────────────────┘
        ┌────────────┬───────────┼───────────┬────────────┐
      Home      Interests    Projects     People      Agents
     (lens)      (lens)       (lens)      (lens)      (lens)
        └────────────┴──── Search / Capture ─┴────────────┘
                 AI suggestions = dashed edges until
                 Ryoma confirms (never silent facts)
```

Rules:
- Views are lenses, never copies. One record, many appearances; edit
  anywhere, consistent everywhere.
- Domain labels are display skins: band/setlist/song = project/means/item
  in music skin; same records underneath.
- Cross-domain links are the product: a practice event links song, band
  member, interest, and agent-prepared loop set in one graph.
- AI-generated insights appear as suggestion cards with provenance
  ("Dora inferred from 3 practice sessions") and Confirm/Dismiss.
  Unconfirmed suggestions never enter counts, digests, or sharing.
- Search indexes titles, bodies, people, and relationship paths.

---

## 5. Desktop / mobile comparison

Consistent across devices (non-negotiable):
- Same five views, same card order of importance, same approval payloads.
- In-place editing inside the tapped card (proven Time L∞per pattern).
- Capture button always reachable; resume card always first on Home.
- State colors and plain-language labels identical.

Mobile (primary):
- Bottom bar navigation, sticky; thumb-reach actions; one column.
- Docked mini-surfaces when a session is active (player pattern).
- Swipe to dismiss digest items; long-press for secondary actions.

Desktop:
- Left rail + 2-3 column card grid; keyboard capture (Cmd+K search).
- Side-by-side compare (e.g., two project cards, approval diff view).
- Player layout precedent: comments right, library below.

Rule: design mobile first at 390px, then let desktop breathe. Never ship
a desktop-only capability Ryoma cannot check on his phone.

---

## 6. Prioritized implementation roadmap

Phase 0 (now): this proposal -> Gress review -> Ryoma decisions (Section 7).
Phase 1 — Resume slice: Home with resume card + changed digest + approval
  queue, fed by existing GitHub/Notion/chat state manually. Proves daily
  value before any data model migration.
Phase 2 — Shared Brain v0.1: Interest/Purpose/Means/Project/Action records
  with typed relationships + provenance; Interests and Projects views as
  lenses; capture inbox + triage.
Phase 3 — Agent Workspace: approval queue integrated with the Approval
  Workflow (Rev 7) once Step 0 transport unblocks; agent activity in
  plain language; usage/cost transparency.
Phase 4 — People + sharing scopes; invitation-only sharing of
  event+setlist bundles; Time L∞per embedded as music project surface.
Phase 5 — Resurface intelligence: cooling-interest nudges, resume
  preparation by agents, weekly reflection. Only after Phases 1-4 prove
  the loop with real use.

Each phase: Gress brief -> Dora implements -> Gress PASS -> Ryoma device
test -> separate push/deploy approval. No phase expands scope silently.

---

## 7. Open questions (Gress / Ryoma decisions)

1. View merge: accept Interests = Philosophy + Knowledge, Projects
   including Music? Or keep Music as its own top-level view?
2. Home data sources for Phase 1: GitHub + Notion + calendar + chat
   approvals — acceptable, or wait for Shared Brain?
3. Interest identity: when two sparks are "the same interest" (merge/
   split rules) — who decides, AI suggestion + Ryoma confirm?
4. Resurface cadence: how often may cooling interests nudge before it
   becomes noise? (Proposal: weekly digest, never push notifications.)
5. Approval queue home: inside Agents view only, or also pinned on Home?
   (Proposal: count + oldest on Home, full queue in Agents.)
6. People scope defaults: new person = private until scoped? Sharing
   bundle = event + setlist confirmed?
7. Naming: keep English view names with Japanese UI labels, or full
   Japanese naming? (Ryoma's UI language is Japanese.)
8. First proof task for the handoff envelope: which real Gress->Dora->
   Gress round-trip should Phase 1 use?

---

## Status

ACCEPTED as a design proposal ready for Gress review (no implementation
requested or performed). Read-only inspection only: no code changes, no
commits/pushes, no Notion edits, no deployment.
