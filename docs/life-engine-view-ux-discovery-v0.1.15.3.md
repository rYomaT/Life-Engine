# Life Engine View & UX Design Discovery v0.1.15.3

Status: DESIGN ONLY — implementation not authorized
Priority: P1
Repository: rYomaT/Life-Engine
Author: Gress task / Dora revision (for Gress review and Ryoma decision)
Date: 2026-12-06
Supersedes: v0.1.15.2 (minor clarification: general provisional
adoption concept vs formal Dimension C Provisionally Accepted
state; Q27 added; Q20 correction and R1-R9 preserved)

Plain-language summary: Life Engine is not a fixed dashboard. It is a
flexible, purpose-aware personal growth environment. You choose View
templates that fit how you live now, switch them when life changes, and
customize layouts, fields, relationships, and workflows over time. Your
private desires are received as they are. Social translation is
OPTIONAL: you may keep an interest entirely personal, explore
possible social connections, translate it into a social/professional
form, or reject suggestions. Original expression and your own values
are always preserved; AI never silently overwrites them. Where you choose, short-term tasks stay connected to medium- and
long-term growth, lightly, never as homework. Three independent state dimensions apply (Section 3), plus a
separate version disposition. Every applicable item carries a
mandatory purpose slot with three distinct facets: whether its
Item Purpose State is initialized, its value if initialized
(Unknown / Deferred, Intentionally Unspecified, or User-Confirmed
Purpose), and whether a clarification prompt is eligible. An
uninitialized slot (empty purpose field) is neither Unknown /
Deferred nor Intentionally Unspecified and is not prompt-eligible.
Each relationship separately has a Relationship Confirmation
State: AI-Proposed, User-Accepted, User-Rejected, or Deferred.
Each purpose statement/version separately has a Purpose
Acceptance Lifecycle (Dimension C lifecycle states: AI-Proposed
Purpose, Deferred, Provisionally Accepted, Explicitly Confirmed,
Rejected, Archived). Dimension C Deferred means the user deferred
deciding on that purpose statement; it is distinct from Dimension B
Deferred (deferring one relationship) and is neither rejection nor
acceptance. Purpose is a first-class entity; every applicable item
has a mandatory purpose slot and supports links to purpose entities,
but an explicit purpose relationship is not mandatory for every item
or action, and an absent relationship does not make the slot optional.
The mandatory slot's value may remain uninitialized; uninitialized
is not Unknown / Deferred or Intentionally Unspecified, and prompt
eligibility follows the initialization facets (Section 3). Superseded is only a version/history
disposition (Current vs Superseded), never a state in any
dimension; superseded versions are inactive and non-actionable.
Play/rest need no meaning. [USER_CONFIRMED — purpose mandatory/
fundamental, provisional adoption, later reconfirmation at an
AI-chosen independent moment, no action-energy consumption]
Purpose is mandatory and fundamental at the system/model level.
Dimension A applicability scope (Section 3, R1): captured
experiences, goals, projects, and events (including practice-category
events) are purpose-bearing items and each carries the mandatory
purpose slot (value may remain uninitialized). Individual actions/
task steps and AI-proposed actions do NOT carry an independent
Dimension A slot: they inherit/show the purpose context of their
parent item and may optionally link explicitly to a purpose entity;
if promoted to a goal/project/event they then gain a slot. Notes/
knowledge attachments, people, templates, and agent tasks likewise
have no independent Dimension A slot (they may link to items/purposes).
Whether interest frames and standalone planned activities are
purpose-bearing slot holders is an open Ryoma decision (Section 10
Q19); until decided they are treated as linkable context, not slot
holders, and no purpose value is invented for them. An explicit
purpose relationship may remain unknown or absent for any item or
action; recommendations and prioritization optimize toward purpose
where one is established. Current (version disposition) means only
the latest version in a lineage, never by itself actionable: a
Current version whose Dimension C state is Rejected or Archived
(or AI-Proposed Purpose / Deferred) does not influence
recommendations as accepted/confirmed. Direct explicit confirmation
is permitted: a user may explicitly confirm an AI-proposed (or
Deferred) purpose without a Provisionally Accepted stage; ordinary
adoption without explicit confirmation remains Provisionally
Accepted only.
AI hypotheses never become authoritative without the appropriate
user decision. Play and rest require no invented meaning. Mandatory does not mean
invented or forced: an uninitialized slot stays uninitialized until
the user establishes a value; established unknown stays
Unknown / Deferred, and Intentionally Unspecified remains respected. An AI-proposed purpose
adopted by the user is Provisionally Accepted — usable, revisable,
never permanent commitment — until Explicitly Confirmed, Deferred,
Revised (successor-creating event), Rejected, or Archived. Reconfirming personal intention happens at
an AI-chosen appropriate independent moment, never attached to every
action: reflection must not consume action energy or interrupt
execution.
[USER_CONFIRMED — Deferred Purpose Discovery] Life Engine supports
discovering purpose over time, not merely recording already-understood
purposes: capture emotionally meaningful experiences first, with no
explanation, classification, purpose, or future application required;
AI later proposes connections as hypotheses for the user to accept,
revise, defer, or reject. The system remains purpose-oriented;
deferred discovery does not make purpose optional. Required example:
an emotionally meaningful experience is captured; capture creates
its mandatory purpose slot UNINITIALIZED (no Dimension A value:
neither Unknown / Deferred nor Intentionally Unspecified, not
prompt-eligible) — capture imposes no explanation, classification,
or purpose decision, and no implicit user decision is inferred.
AI proposes a connection to an existing interest; that relationship
is AI-Proposed; the user accepts it; that relationship becomes
User-Accepted; the original experience's slot remains uninitialized
unless the user separately performs an item-level act establishing
its Dimension A value (Section 3 R1). Accepting a relationship,
and adopting/deferring/rejecting a purpose statement (Dimension C),
never initialize Dimension A. Multiple independent proposals may
coexist for one item; none silently replaces its original
expression or Item Purpose State. Confirming a purpose statement
in Dimension C confirms that statement/version only; it does not
confirm it as the purpose of every linked item — each item's
Dimension A becomes User-Confirmed Purpose only by a separate
item-level confirmation for that item (Section 3 R2). Recommendation
eligibility for an item requires, together: Current disposition,
an eligible Dimension C state, and an active item-purpose link;
Current + Explicitly Confirmed alone is never sufficient for an
item whose link is absent, merely proposed, deferred, rejected, or
ended (Section 3 R4).

Confirmation scope (v0.1.14 R6): Dimension C belongs to a purpose
statement/version, never to an item. An item-level confirmation
alone changes only that item's Dimension A and must not implicitly
set Dimension C to Explicitly Confirmed; confirming a statement/
version changes only Dimension C and must not confirm every linked
item. One user gesture may record both changes only when the
user's expressed intent explicitly covers both scopes, and the
record must still distinguish the two acts. User-authored undecided
purpose drafts (R7/R8): wording the user has written or revised but
not yet decided on is a pre-version DRAFT — it has no Dimension C
lifecycle state, is neither Current nor Superseded, creates no
successor, supersedes nothing, and never influences
recommendations. Deferred in Dimension C means only that the user
explicitly chose to defer deciding on that purpose statement; an
undecided draft is never classified Deferred by default. Revising
wording is not provisionally adopting the result: a draft becomes a
purpose version only through an explicit lifecycle decision
(adopt provisionally, explicitly confirm the statement, explicitly
defer, or discard/reject the draft). Pending successor (R9): when a
confirmed purpose A is replaced by a successor version B that is
AI-Proposed Purpose or Deferred, B is not the item's confirmed
purpose; the item's previously confirmed period closes and is
preserved in history, Dimension A returns to initialized
Unknown / Deferred, the active link to A ends as historical, any
link to B is pending (not active), and neither superseded A nor
pending B influences recommendations for the item.

Shared purpose versions (v0.1.15 R9): when one purpose version is
linked to multiple items, revision scope must be explicit.
An ITEM-SPECIFIC revision ("change the purpose for this item")
forks a new purpose lineage/version for that item only; the shared
predecessor remains Current in its own lineage, and every other
linked item's Dimension A, active link, and recommendation
eligibility are unchanged. A SHARED statement revision ("change
this purpose statement itself") creates the successor in the same
lineage and supersedes the predecessor for all items: every active
link to the predecessor ends as historical, no item may keep an
apparently active User-Confirmed Purpose tied to the Superseded
version, each previously item-confirmed item's confirmed period
closes and is preserved and its Dimension A returns to initialized
Unknown / Deferred ("purpose under revision") until that item's own
later decision, and successor links are pending — never active —
until established per item. Ambiguous revision scope creates no
successor: the wording stays a draft (R7/R8) until the user states
the scope, in a review context, never by interrupting execution.
Explicit deferral within Dimension A Unknown / Deferred
(v0.1.15): the value stays Unknown / Deferred, but an explicit
"decide later" postponement is recorded as a separate deferral
posture with the user's chosen resurface point/condition (or none).
Ordinary established unknown remains eligible for gentle,
deferrable clarification in digest/review contexts (projects/
events); explicitly postponed items are NOT prompt-eligible until
the chosen resurface point arrives or the user reopens them, and
then resurface once in digest/review — never as a push, never
attached to execution. Dismissing one prompt is not explicit
deferral, and inactivity never converts unknown into postponed or
Intentionally Unspecified. Phase 1 Resume slice (v0.1.15,
Section 9): manually prepared data only — minimum resume records
(where left off, next smallest step, blockers, changes since last
acknowledged review, provenance/freshness), a Changed Digest, and
an Approval Queue that records decisions without executing them.
No automatic integrations or external writes are authorized;
observable acceptance criteria are defined in Section 9.

Provisional adoption, personal conviction, and embodiment
(v0.1.15.2) [USER_CONFIRMED principles; mechanics DORA_PROPOSAL]:
personally confirmed values and intentions are evidence of strong
personal conviction; values adopted from outside or suggested by AI
remain provisionally adopted (conceptual principle) until the user
explicitly confirms them as their own. Terminology (v0.1.15.3):
"provisional adoption" is the general concept, applicable to
values, knowledge, skills, habits, methods, and ways of thinking;
"Dimension C Provisionally Accepted" is a formal lifecycle state
only for a purpose statement/version. Adopting a standalone value,
skill, or habit does not automatically create a Dimension C entity
or assign it a Dimension C state; how such standalone provisional
adoption and personal confirmation are represented is open (Q27).
Provisional adoption is a constructive stage for
exploring an idea's essence and personal relevance through trial,
practice, and reflection — not an inferior, invalid, or merely
uncertain state, and never a permanent commitment. The principle
extends beyond values/purposes to knowledge, skills, habits,
methods, and ways of thinking. Two distinct models apply and must
not be merged: (1) values/intentions maturation — external
encounter or provisional adoption -> personal examination ->
explicit personal conviction (Dimension C tracks this only when
the value/intention is represented as a purpose
statement/version); (2) learning/skill development — encounter ->
provisional adoption/trial -> practice in real situations ->
reflection on results and limitations -> adaptation and personal
integration -> embodiment as flexible, independent capability.
The learning progression is illustrative, not a mandatory linear
sequence: repetition, pauses, revisions, method changes, and
revisiting earlier stages are normal. Confirming a purpose does
not imply mastering its means; mastering a skill does not imply
endorsing its associated values. AI supports discovery, practice
opportunities, reflection, and adaptation, without attaching
reflection questions to individual execution actions or consuming
action energy (Section 3).

All sample names, schedules, activities, and personal details in
examples are FICTIONAL EXAMPLES unless explicitly marked otherwise.

---

## 0. Provenance classification

Every requirement or design element in this document carries one label.
Default rule [DORA_PROPOSAL mechanics]: any detailed operational
mechanic not explicitly tagged in the body or listed in the provenance
table is DORA_PROPOSAL. Untagged mechanics must never be treated as
USER_CONFIRMED or PREVIOUSLY_AGREED, and no label may be upgraded
without evidence of Ryoma's direct statement or a traceable prior
agreement.

| Label | Meaning |
|---|---|
| USER_CONFIRMED | Ryoma stated or decided this directly |
| PREVIOUSLY_AGREED | Agreed earlier with Gress / in Notion philosophy |
| GRESS_PROPOSAL | Gress proposed; not yet Ryoma's decision |
| DORA_PROPOSAL | Dora proposes in this document |
| ASSUMPTION | Working assumption; needs validation |

### Provenance table (key items)

| Item | Label |
|---|---|
| Life Engine = find/grow/deepen interests; AI pushes interests to near-realization | PREVIOUSLY_AGREED (Notion "Life Engine Dev", philosophy/agreed direction, 2026-12-05; principle, mechanics DORA_PROPOSAL where noted) |
| Humans change/forget; AI remembers, reconnects, low-friction resume; never bind to past goals | PREVIOUSLY_AGREED (Notion "Life Engine Dev" — philosophy: humans change/forget, AI remembers/resume, agreed 2026-12-05; principle) |
| Interest -> Purpose -> Means -> Project -> Action, many-to-many, cyclic | PREVIOUSLY_AGREED (Notion "Life Engine Dev" — structure: interest/purpose/means/project/action, 2026-12-05; principle) |
| Capture/Connect/Triage/Resurface/Resume/Revise loop | PREVIOUSLY_AGREED (Notion "Life Engine Dev", philosophy/agreed direction, 2026-12-05; principle, mechanics DORA_PROPOSAL where noted) |
| Event = purpose + means + expected effect; practice = event category. Event always has a mandatory purpose slot; slot may be uninitialized (empty field) or initialized to Unknown / Deferred awaiting clarification | USER_CONFIRMED |
| One shared skeleton, labels change per field | USER_CONFIRMED |
| Sharing scoped by relationship; invitation-only for now | USER_CONFIRMED |
| Japanese UI language; phone checking ~390px | USER_CONFIRMED |
| Agents prepare, Ryoma decides; approval boundaries | USER_CONFIRMED |
| Five View templates + Search/Capture cross-layer | DORA_PROPOSAL (v0.1), retained per GRESS_PROPOSAL correction |
| Selectable, switchable, progressively customizable templates (direction) | USER_CONFIRMED |
| Template mechanics: pinning, variant saving, layout fields | DORA_PROPOSAL |
| Short/medium/long-term purpose continuity (direction) | USER_CONFIRMED |
| Purpose-continuity mechanics: horizon balance, prompt cadence | DORA_PROPOSAL |
| Personal desire before OPTIONAL social translation (direction) | USER_CONFIRMED |
| Translation pipeline mechanics | DORA_PROPOSAL |
| Values/perspectives as first-class concerns (direction) | USER_CONFIRMED |
| Fact/pattern/hypothesis layer mechanics | DORA_PROPOSAL |
| Multiple concrete usage examples per template | USER_CONFIRMED |
| AI explores personal values <-> social value connections | USER_CONFIRMED |
| Learn from others' usage patterns and adapt own usage | USER_CONFIRMED |
| Community forum/permission mechanics | DORA_PROPOSAL |
| Equal desktop/mobile product importance (direction) | USER_CONFIRMED |
| Platform-specific layout details; 390px validation width | DORA_PROPOSAL |
| Phase 1 Resume slice first | DORA_PROPOSAL |
| Resurface weekly digest, no push | ASSUMPTION |
| Approval queue count on Home, full queue in Agents | DORA_PROPOSAL |
| Deferred Purpose Discovery (core principle): capture emotionally meaningful experiences first; purpose discovered over time | USER_CONFIRMED |
| AI retrospective discovery proposing connections as hypotheses; user accept/revise/defer/reject | USER_CONFIRMED |
| Gentle purpose prompts for projects/events without stated purpose; deferrable, non-blocking | USER_CONFIRMED |
| Prompt timing / retrospective cadence mechanics | DORA_PROPOSAL / open question |
| Item Purpose State: Unknown / Deferred | USER_CONFIRMED (Deferred Purpose Discovery direction) |
| Item Purpose State: Intentionally Unspecified (no prompt; play/rest protected) | USER_CONFIRMED |
| Item Purpose State: User-Confirmed Purpose | USER_CONFIRMED |
| Relationship Confirmation State: AI-Proposed (hypothesis, never auto-confirmed) | USER_CONFIRMED (direction); mechanics DORA_PROPOSAL |
| Relationship Confirmation State: User-Accepted / User-Rejected / Deferred | USER_CONFIRMED (direction); mechanics DORA_PROPOSAL |
| Independent dimensions: Item Purpose State vs Relationship Confirmation State vs Purpose Acceptance Lifecycle; multiple proposals coexist; relationship acceptance never changes item purpose | USER_CONFIRMED (direction); record mechanics DORA_PROPOSAL |
| Labeled AI proposals may appear in discovery/review digest or proposal queue; excluded from authoritative counts/ordinary sharing | DORA_PROPOSAL (mechanics consistent with USER_CONFIRMED hypothesis/accept-revise-defer-reject direction) |
| Untagged operational mechanics default to DORA_PROPOSAL, never USER_CONFIRMED | DORA_PROPOSAL |
| Purpose mandatory/fundamental at system/model level; optimize toward purpose; unknown distinguished, never invented | USER_CONFIRMED (Ryoma direct confirmation; mechanics DORA_PROPOSAL) |
| AI-proposed purpose adopted = Provisionally Accepted, not final personal confirmation; adoption != permanent commitment | USER_CONFIRMED (Ryoma direct confirmation) |
| Purpose Acceptance Lifecycle mechanics (states/transitions/versioning) | DORA_PROPOSAL |
| Later opportunity to reconsider/confirm own intention; AI chooses appropriate independent moment for reconfirmation | USER_CONFIRMED (Ryoma direct confirmation; timing mechanics DORA_PROPOSAL) |
| Reconfirmation not attached to human actions, must not consume action energy or interrupt execution; reflection/execution separation | USER_CONFIRMED (Ryoma direct confirmation) |
| Dimension C Purpose Acceptance Lifecycle states/transitions; Provisionally Accepted only in C, not Item Purpose State | DORA_PROPOSAL (mechanics implementing USER_CONFIRMED provisional-adoption principle) |
| Superseded = separate version/history disposition (Current vs Superseded), not a Dimension B/C state; superseded versions inactive, non-actionable, excluded from recommendations; provenance preserved | DORA_PROPOSAL |
| Item Purpose State initialization facets (initialized? / value / prompt eligibility); empty field uninitialized, not Unknown/Intentionally, not prompt-eligible | DORA_PROPOSAL (recommended alternative A, Section 3; Ryoma decision pending) |
| Project/Event initial state: empty field != established Unknown/Deferred; prompt by state not blank | DORA_PROPOSAL (consistent with USER_CONFIRMED non-blocking prompts) |
| Reflection timing signals, cadence, interruption budgets, provisional weighting, conflict optimization, propagation mechanics | DORA_PROPOSAL / open questions |
| Dimension C Deferred lifecycle state (defer deciding on one purpose statement; distinct from Dimension B Deferred; neither rejection nor acceptance) | DORA_PROPOSAL (mechanics implementing USER_CONFIRMED accept/revise/defer/reject direction) |
| Purpose first-class entity; mandatory purpose slot + supported links; explicit relationship not mandatory; absent relationship does not make slot optional | USER_CONFIRMED (purpose mandatory/fundamental principle); slot/link mechanics DORA_PROPOSAL |
| Initialization alternative A retained as provisional working proposal only | DORA_PROPOSAL — NOT USER_CONFIRMED; Ryoma decision pending (Section 10 Q17) |
| Confirmed-purpose revision: history preserved, never silently downgraded/rewritten/erased | DORA_PROPOSAL mechanics (consistent with USER_CONFIRMED original-expression/provenance preservation) |
| Dimension A applicability scope: captured experiences, goals, projects, events (incl. practice) carry mandatory slot; individual/proposed actions inherit parent purpose context, no independent slot; notes/people/templates/agent tasks no slot | DORA_PROPOSAL working rule implementing USER_CONFIRMED mandatory-purpose principle; interest-frame / standalone-activity scope OPEN Ryoma decision (Q19), not USER_CONFIRMED |
| Dimension A complete transitions incl. User-Confirmed Purpose -> Intentionally Unspecified as explicit user revision with closed confirmed period preserved | DORA_PROPOSAL mechanics |
| Direct explicit confirmation in Dimension C (AI-Proposed Purpose or Deferred -> Explicitly Confirmed without provisional stage) when user explicitly confirms; adoption alone = Provisionally Accepted | USER_CONFIRMED principle (provisional vs explicit confirmation distinction); transition mechanics DORA_PROPOSAL |
| Current = latest version in lineage only; actionable/recommendation influence determined by Dimension B/C state, so Current Rejected/Archived is inactive | DORA_PROPOSAL mechanics |
| Generalized successor rules: successor initial Dimension C from user expression/authorship; predecessor Superseded immediately on successor creation, C frozen, never reactivated | DORA_PROPOSAL mechanics |
| Captured-experience initialization (v0.1.13 R1): capture creates mandatory slot uninitialized; Dimension A initializes only by item-level user act (establish Unknown / Deferred, choose Intentionally Unspecified, confirm this item's purpose, or accept an explicit classification naming the value); relationship acceptance and Dimension C decisions never initialize A | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED capture-without-explanation and initialization-facet direction; alternative A still Ryoma decision Q17) |
| Dimension C confirmation scope (v0.1.13 R2): C Explicitly Confirmed confirms the purpose statement/version only; item Dimension A User-Confirmed Purpose requires separate item-level confirmation plus active item-purpose link; confirming a version never updates all linked items | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED dimension independence) |
| Dimension B successor rules (v0.1.13 R3): accept/defer/reject/leave-proposed as-is change the same version, no successor; only revising terms creates a successor (predecessor Superseded, frozen); successor initial B by expression; deferral is never acceptance | DORA_PROPOSAL mechanics |
| Recommendation eligibility (v0.1.13 R4): requires Current disposition + eligible Dimension C state + active item-purpose link, weighted also by item Dimension A; unlinking one item changes neither the version nor other items' links | DORA_PROPOSAL mechanics |
| Dimension C edge cases (v0.1.13 R5): Explicitly Confirmed cannot transition directly to Rejected or Deferred (archive, revise to successor, or unlink at item level instead; erroneous confirmation is an audited correction, Q21); Rejected/Archived terminal per version, successor-only change, never reactivated | DORA_PROPOSAL mechanics |
| Dimension C confirmation scope (v0.1.14 R6): C belongs to the purpose statement/version; item-level confirmation alone changes only that item's Dimension A, statement confirmation alone changes only C; one gesture records both only when expressed intent explicitly covers both scopes | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED dimension independence) |
| User-authored undecided purpose draft (v0.1.14 R7): pre-version draft with no Dimension C state and no Current/Superseded disposition; Deferred only on explicit user deferral; draft becomes a version only by explicit lifecycle decision | DORA_PROPOSAL mechanics |
| Revision vs provisional adoption (v0.1.14 R8): revising wording alone never implies Provisionally Accepted; successor lifecycle follows the user's actual expressed decision, for every predecessor state | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED provisional-vs-explicit distinction) |
| Pending successor after confirmed purpose (v0.1.14 R9): AI-Proposed/Deferred successor B is not item-confirmed; confirmed period for A closes and is preserved, Dimension A returns to initialized Unknown / Deferred, active link to A ends historical, link to B pending, neither version recommendation-eligible for the item | DORA_PROPOSAL mechanics |
| Shared purpose-version revision (v0.1.15 R9): item-specific revision forks a new lineage for that item only, shared predecessor stays Current and other items unchanged; shared statement revision supersedes predecessor for all linked items, closing/preserving each item-confirmed period, Dimension A returning to initialized Unknown / Deferred, successor links pending until established per item; ambiguous scope stays a draft | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED dimension independence and history preservation) |
| Explicit deferral posture within Dimension A Unknown / Deferred (v0.1.15): explicit postponement recorded separately from the A value, suspends prompt eligibility until user-chosen resurface point/condition or reopening; ordinary unknown stays gentle-prompt-eligible in digest/review; dismissal/inactivity never implies deferral | DORA_PROPOSAL mechanics (implementing USER_CONFIRMED gentle, deferrable, non-blocking prompts and no action-energy consumption; cadence/defaults open Q11/Q24) |
| Phase 1 Resume slice minimum manual data, Resume / Changed Digest / Approval Queue behavior, and observable acceptance criteria (v0.1.15, Section 9); decisions recorded, never executed; no automatic integrations/external writes | DORA_PROPOSAL mechanics within USER_CONFIRMED approval boundaries; manual-data preparation ownership/cadence open Q6 |
| Personally confirmed values/intentions = evidence of strong personal conviction; adopted external or AI-suggested values remain provisionally adopted (conceptual; Dimension C Provisionally Accepted only for purpose statements/versions, clarified v0.1.15.3) until explicit personal confirmation (v0.1.15.2) | USER_CONFIRMED |
| Provisional adoption is a constructive exploration stage (essence/personal relevance), not inferior/invalid/merely uncertain, and not permanent commitment; extends to knowledge, skills, habits, methods, ways of thinking (v0.1.15.2) | USER_CONFIRMED (principle); representation mechanics DORA_PROPOSAL |
| Two distinct models: values/intentions maturation (encounter/provisional adoption -> personal examination -> explicit personal conviction) vs learning/skill development (encounter -> trial -> practice -> reflection -> adaptation -> embodied capability); neither implies the other (v0.1.15.2) | USER_CONFIRMED (distinction); stage names/mechanics DORA_PROPOSAL |
| General provisional adoption (concept) vs Dimension C Provisionally Accepted (formal lifecycle state for purpose statements/versions only); standalone adopted values/knowledge/habits/methods do not automatically become Dimension C entities (v0.1.15.3); representation open Q27 | USER_CONFIRMED principles (provisional adoption, personal conviction, embodiment as distinct user-declared outcomes); terminology/representation mechanics DORA_PROPOSAL |
| Learning progression is illustrative and non-linear: repetition, pauses, revisions, method changes, revisiting earlier stages allowed (v0.1.15.2) | USER_CONFIRMED (principle); mechanics DORA_PROPOSAL |
| AI supports discovery, practice opportunities, reflection, adaptation without attaching reflection to execution actions or consuming action energy (v0.1.15.2) | USER_CONFIRMED (principle); timing/surfacing mechanics DORA_PROPOSAL |

---

## 1. Existing implementation inventory (unchanged from v0.1)

- GitHub rYomaT/Life-Engine: technical foundation only (main README;
  Step 1 Foundation; Step 2 Approval Store; review branch with
  operational ledger, 56/56 tests at Correction 8). No UI code exists.
- Time L∞per: proven mobile UX patterns (sticky bars, in-place card
  editing, docked mini-player, TOC settings, localStorage restore).
- Guitar dashboard: band -> setlist -> song living prototype of the
  shared skeleton; events, practice tab, sharing scopes.
- Notion "Life Engine Dev": philosophy/long-term memory; rich but
  single-page, no schema.
- Agent infrastructure: Gress briefs/reviews, Dora implements, Ryoma
  decides; approval workflow design complete; Step 0 transport blocked.

Nothing existing is discarded. [DORA_PROPOSAL — design stance in this document]

---

## 2. View templates — selectable starting patterns

[USER_CONFIRMED] All candidate Views remain available as templates:
Home, Interests, Projects, People, Agents, plus cross-cutting
Search/Capture. No permanent information architecture is forced.

Template mechanics [DORA_PROPOSAL]:
- Select multiple templates; pin 3-6 to navigation; others one tap away.
- Switch templates anytime; data underneath never moves (views are
  lenses over one shared model).
- Customize per template: card order, visible fields, grouping,
  relationship display, workflow steps, labels per field/skin.
- Save customizations as personal variants; optionally share variants
  to the community area (Section 7).
- Templates evolve: usage patterns suggest layout improvements; user
  accepts or dismisses. Nothing auto-rearranges silently.

### 2.1 Home template
Purpose: where am I, what matters, what's next — in five seconds.
Shows: resume card, today, attention/blocked, agent-ready, changed
digest, interests pulse. Actions: resume, approve/decline, capture.
Immediate: five answers. On demand: reflection views.
Phase 1 behavior for the resume card, Changed Digest, and
approval-queue entry is specified in Section 9 (manually prepared
data; decisions recorded, not executed) [DORA_PROPOSAL mechanics].

Examples (all FICTIONAL):
1. Morning restart. Situation: user "A" returns after 3 busy days.
   Problem: forgotten context. Use: resume card says last session,
   next step, one blocked item. Outcome: back in flow in a minute.
   Connects: Projects, Agents. AI: prepared the resume summary.
2. Decision morning. Situation: two approvals waiting. Problem:
   scattered chat cards. Use: agent-ready queue with exact payloads.
   Outcome: both decided before coffee. Connects: Agents, Projects.
   AI: prepared payloads and evidence links.
3. Quiet day. Situation: nothing urgent. Problem: dashboard anxiety.
   Use: Home shows one resurfaced interest and nothing red. Outcome:
   permission to explore. Connects: Interests. AI: chose resurface
   gently, weekly cadence.

### 2.2 Interests template (Life & Philosophy + Knowledge & Ideas)
Purpose: interest lifecycle — find, grow, deepen, pause, revive.
Shows: interest cards with temperature, purposes, values, last touch.
Actions: capture spark, promote frame (reversible), pause guilt-free.
Deferred discovery [USER_CONFIRMED]: an emotionally meaningful
experience may live here as a captured spark whose mandatory
purpose slot is UNINITIALIZED at capture (no Dimension A value —
distinct from Unknown / Deferred, Intentionally Unspecified, and
User-Confirmed Purpose; Section 3 R1). It becomes Unknown /
Deferred only if the user later explicitly establishes that value
for discovery. Original expression
and context are preserved verbatim; later interpretations are
separate, labeled records layered alongside, never replacing the
original. Three independent dimensions apply (Section 3): the item's
Item Purpose State (Dimension A, mandatory slot possibly
uninitialized), each relationship's Relationship Confirmation State
(Dimension B: AI-Proposed / User-Accepted / User-Rejected / Deferred),
and each purpose statement/version's Purpose Acceptance Lifecycle
(Dimension C lifecycle states incl. Deferred for that statement). Required example: an emotionally meaningful experience
is captured, purpose slot uninitialized; AI proposes a
connection to an existing interest, that relationship AI-Proposed;
the user accepts it, that relationship User-Accepted; the original
experience's slot remains uninitialized unless the user separately
performs an item-level act establishing its Dimension A value
(establish Unknown / Deferred, choose Intentionally Unspecified,
or confirm its own purpose). Multiple independent AI-Proposed
hypotheses may coexist for one experience. Interest frames are
linkable context; whether they independently hold a Dimension A
slot is open (Section 3 R1, Q19) — no purpose value is invented
for an interest frame meanwhile.

Examples (FICTIONAL):
1. New spark. Situation: user hears a sound and wants to build synths.
   Problem: spark dies in notes app. Use: capture raw desire, no
   classification. Outcome: interest frame created, linked later.
   Connects: Capture, Projects. AI: receives original expression,
   suggests connections (unconfirmed).
2. Cooling interest. Situation: language learning untouched 2 months.
   Problem: guilt or forgetting. Use: card shows why it mattered,
   smallest resume step. Outcome: revive or pause consciously.
   Connects: Home resurface. AI: pattern observation, labeled as such.
3. Values check. Situation: career interest vs family value tension.
   Problem: hidden conflict. Use: values panel distinguishes stated
   values from AI hypotheses. Outcome: user examines, decides.
   Connects: People, Projects. AI: proposes interpretations only.

### 2.3 Projects template (incl. Music & Creative as project type)
Purpose: means in motion; project = purpose + means + expected effect.
Projects and events are purpose-bearing Dimension A slot holders
(Section 3 R1); their individual actions/task steps inherit this
purpose context and have no independent Dimension A slot.
Shows: state, next action, owner, evidence, purpose chain upward.
Purpose prompts [USER_CONFIRMED]: a project/event whose Item
Purpose State is established as Unknown / Deferred is eligible for
a gentle, recurring, deferrable prompt to clarify or establish its
purpose. Intentionally Unspecified receives NO purpose
prompt. A blank purpose field alone must not automatically trigger
a prompt: the Item Purpose State must first be established or confirmed
(e.g. by the user, or by an explicit classification step the user
accepts). Registration remains non-blocking and under user control. Capture/registration is never blocked; AI never invents
a purpose on the user's behalf; the prompt is support, not a punitive
warning; the user may defer it while the item stays visible for later
review. Project/Event initialization [DORA_PROPOSAL mechanics, alternative A
in Section 3, Ryoma decision pending]: creating a Project/Event
creates the mandatory purpose slot but does NOT initialize its
value. Empty purpose field = initialized: no, value: none,
prompt-eligible: no — explicitly neither Unknown / Deferred nor
Intentionally Unspecified. Unknown / Deferred is established only
by user choice or an explicit classification step the user accepts
(initialized: yes, value: Unknown / Deferred, prompt-eligible:
yes for open-unknown projects/events in digest/review; no while
explicitly postponed until resurface/reopening — v0.1.15). Intentionally Unspecified = user chose
no purpose (initialized: yes, prompt-eligible: no).
Assigned-but-provisional purpose = Dimension C Provisionally
Accepted purpose version with an active item-purpose link;
adopting the statement does not initialize Dimension A, which
remains whatever it was (uninitialized, or initialized
Unknown / Deferred if previously established). A purpose statement
confirmed in Dimension C (C Explicitly Confirmed) is likewise not
by itself A User-Confirmed Purpose: that requires the user to
separately confirm the statement as THIS item's purpose, with an
active item-purpose link (Section 3 R2). Scope rule (v0.1.14 R6):
that item-level act alone yields only A User-Confirmed Purpose for
that item; it does NOT set Dimension C to Explicitly Confirmed,
because Dimension C belongs to the purpose statement/version, not
to the item. Conversely, confirming the statement/version changes
only Dimension C and does not confirm any linked item's Dimension
A. A single user gesture may record both an item-level confirmation
and a statement-level confirmation only when the user's expressed
intent explicitly covers both scopes (e.g. "this statement is my
intention, and it is the purpose of this project"); the two acts
remain separately recorded. Prompt eligibility follows the established
state facets, never a blank field alone. Registration/execution
never blocked.
Explicit deferral (v0.1.15) [DORA_PROPOSAL mechanics]: if the user
answers a clarification prompt with an explicit "decide later"
(postpone), Dimension A remains initialized Unknown / Deferred and
a separate deferral posture records the postponement and any
user-chosen resurface point/condition. While postponed, the item
is not prompt-eligible; it resurfaces at most once in a digest/
review context when the chosen point arrives (or when the user
reopens it), where the user may establish a purpose, postpone
again, choose Intentionally Unspecified, or leave it unknown.
Ordinary established Unknown / Deferred without explicit
postponement remains eligible for gentle, deferrable prompts in
digest/review contexts only. Merely dismissing/ignoring one prompt
is not explicit deferral, and inactivity changes nothing. Prompts
never block registration or execution and are never attached to a
human action in progress (Section 3).

Examples (FICTIONAL):
1. Creative work. Situation: band preparing a live set. Problem:
   practice scattered. Use: music skin (band/setlist/song), loops,
   practice events. Outcome: rehearsal plan visible. Connects:
   People (members), Interests. AI: prepares loop sets as suggestions.
2. Work project. Situation: freelance site launch blocked on client.
   Problem: waiting invisible. Use: blocked state + waiting-on person.
   Outcome: follow-up drafted. Connects: People, Agents. AI: drafts,
   user approves.
3. Learning project. Situation: statistics course, week 6 slump.
   Problem: purpose forgotten. Use: purpose chain shows long-term
   capability goal. Outcome: motivation reconnected, smaller step.
   Connects: Interests. AI: alternative approaches proposed.

### 2.4 People template
Purpose: who matters, what scope, what is shared, open threads.

Examples (FICTIONAL):
1. Relationship care. Situation: friend's big event tomorrow.
   Problem: forgotten. Use: person card + today strip. Outcome:
   message sent in time. Connects: Home. AI: draft prepared.
2. Collaboration. Situation: teacher outside the band should see one
   setlist. Problem: all-or-nothing sharing. Use: scoped share bundle
   (event + setlist). Outcome: precise sharing. Connects: Projects.
   AI: checks scope before sending; user approves.
3. Community mentor. Situation: learning from someone's workflow.
   Problem: no path. Use: shared template variant adopted. Outcome:
   new pattern tried. Connects: Community (Section 7). AI: adapts
   variant to user's data.

### 2.5 Agents template
Purpose: what agents prepared, await approval, and did — plainly.
AI roles include retrospective discovery [USER_CONFIRMED]: revisiting
captured experiences, proposing connection hypotheses, and issuing
gentle purpose prompts — always labeled, never auto-confirmed, and
never inventing purpose on the user's behalf. Unconfirmed proposals
are excluded from authoritative counts and ordinary sharing, but
clearly labeled proposals may appear in a dedicated discovery/review
digest or proposal queue in Agents/Home; that visibility implies
neither confirmation nor authorization to share. User may accept,
revise, defer, or reject each proposal. AI-proposed actions carry
no independent Dimension A slot; they show their parent item's
purpose context and any purpose link with its Dimension C state.
Phase 1 Approval Queue behavior (exact proposed action, scope,
evidence, reversibility, decision recorded without execution) is
specified in Section 9 [DORA_PROPOSAL mechanics].

Examples (FICTIONAL):
1. Approval queue. Situation: agent prepared a code correction.
   Problem: trust. Use: exact payload + evidence (tests, hashes).
   Outcome: informed approve/decline. Connects: Projects. AI: did
   work, shows proof. NOTE: approval UI design does NOT authorize
   execution or external writes; each action still needs its own
   explicit authorization. [USER_CONFIRMED boundary]
2. Research prep. Situation: user curious about a topic. Problem:
   no time. Use: agent-ready research brief. Outcome: read in
   5 minutes, spark captured. Connects: Interests. AI: prepared,
   labeled hypotheses.
3. Cost transparency. Situation: worry about usage. Problem: opaque.
   Use: allowance-relative summary, USD $0 policy visible. Outcome:
   calm. Connects: Home. AI: reports own consumption.

### 2.6 Search / Capture layers
Capture: one button everywhere; raw expression welcome; classification
later. [USER_CONFIRMED] When something moves the user's heart, sparks
excitement, or resonates strongly, capture must preserve that
experience immediately — the user may know only that it moved them.
No explanation, classification, purpose, or future application is
required at capture time; original expression and relevant context
are preserved; purpose and relationships may be discovered later.
Search: all domains, relationship-path explanations, including
"experiences whose purpose slot is uninitialized" and "experiences
whose Item Purpose State is Unknown / Deferred" as distinct
findable states (never conflated).

Examples (FICTIONAL):
1. Capture mid-walk: voice note "that chord progression feeling".
   AI stores verbatim, suggests interest link later.
2. Search "why did I save this?": result shows provenance path.
3. Capture a desire too personal for social form: stays private,
   translation help offered, never forced (Section 5).

---

## 3. Purpose continuity: short, medium, long term

[USER_CONFIRMED direction] Immediate tasks must not consume attention
until medium/long-term growth is lost. Purpose connections are
optional and honest — not every action must have a purpose chain.
Life Engine is purpose-oriented at the system level; explicit purpose
links are not mandatory for every individual action, and that does not
make purpose itself optional. Three independent state dimensions,
used with identical names and meanings in the summary, provenance
table, and Sections 2, 3, and 8:

Applicability scope of Dimension A (R1) [DORA_PROPOSAL working
rule; borderline types open, Q19]: purpose-bearing items that MUST
carry the mandatory purpose slot are (i) captured experiences,
(ii) goals, (iii) projects, and (iv) events, including
practice-category events. This grounds the USER_CONFIRMED
mandatory/fundamental purpose principle without forcing an explicit
purpose relationship on every action and without inventing values:
the slot always exists on these types, its value may remain
uninitialized, and an explicit link to a purpose entity may remain
unknown or absent. Items that do NOT carry an independent
Dimension A slot: individual actions/task steps and AI-proposed
actions (they inherit/show the parent goal/project/event purpose
context and may optionally link explicitly to a purpose entity;
promotion to goal/project/event creates a slot then), notes/
knowledge attachments, people, View templates, and agent tasks
(linkable to items/purposes, no own purpose state). OPEN, not
silently decided: whether interest frames and standalone planned
activities (not yet a project/event) are slot holders — until
Ryoma decides (Q19) they are linkable context only and no purpose
value is invented for them. Play/rest items that are captured
experiences/events keep a slot whose respected value may be
Intentionally Unspecified; play/rest as mere actions need no slot
and no meaning.

A. Item Purpose State — the purpose status of a purpose-bearing
item itself (captured experience, goal, project, or event):
- Unknown / Deferred: purpose not yet known, to be discovered over
  time (projects/events: eligible for gentle clarification prompts).
- Intentionally Unspecified: the user has chosen not to specify a
  purpose; no purpose prompt; a valid, respected state.
- User-Confirmed Purpose: the user has confirmed the item's own
  purpose.
Unknown / Deferred and Intentionally Unspecified are never merged.
Casual activity, play, and rest are explicitly protected from
forced meaning assignment. Relationship proposal status is never an
Item Purpose State.
Deferral posture within Unknown / Deferred (v0.1.15)
[DORA_PROPOSAL mechanics]: Unknown / Deferred is ONE Dimension A
value with two behaviorally distinct postures, recorded as a
separate facet — never as a fourth A value and never inferred:
(i) OPEN UNKNOWN: the user has established that the purpose is not
yet known / to be discovered, without explicitly postponing the
question. Projects/events in this posture are prompt-eligible for
gentle, deferrable clarification in digest/review contexts
(cadence open, Q11); captured experiences carry no clarification
obligation (discovery only). (ii) EXPLICITLY POSTPONED: the user
has explicitly chosen "decide later" for this item. The record
keeps the postponement act, its date/provenance, and the
user-chosen resurface point or condition if any (a date, a
milestone/event, "when I reopen it", or none stated). While
postponed the item is NOT prompt-eligible and purpose-discovery
resurfacing for it is paused; user-initiated viewing, search, and
execution are unaffected, and already-pending labeled proposals
remain passively visible in the proposal queue without new
prompting. When the resurface point arrives, the item becomes
prompt-eligible again for ONE gentle resurfacing in a digest/
review context (never a push notification by default, never
attached to execution); the user may then establish/confirm a
purpose, choose Intentionally Unspecified, postpone again with a
new resurface point, or return it to open unknown. If no
resurface point was chosen, there is no recurring prompt: the item
resurfaces only when the user reopens it or in a user-opened
review listing, passively. Distinctions that must never be
collapsed: dismissing or ignoring a single prompt is not explicit
postponement (posture stays open unknown; only that prompt
instance is dismissed); inactivity, age, or AI judgment never
converts open unknown into postponed or Intentionally
Unspecified; explicit postponement is not Intentionally
Unspecified (the question is deferred, not declined — the item
remains purpose-oriented and discoverable later); and Dimension A
postponement is distinct from Dimension B Deferred (one
relationship) and Dimension C Deferred (one purpose statement).
Default resurface intervals/triggers, if any are ever offered as
one-tap choices, are an open Ryoma decision (Q24); no default is
assumed here.

B. Relationship Confirmation State — the status of one individual
connection between items, named separately (never numbered as
purpose states):
- AI-Proposed: a labeled AI hypothesis awaiting the user.
- User-Accepted: the user accepted this relationship.
- User-Rejected: the user rejected this relationship.
- Deferred: the user deferred deciding on this relationship.
Transitions: AI-Proposed -> User-Accepted, User-Rejected, or
Deferred; Deferred -> User-Accepted or User-Rejected when revisited;
User-Rejected relationships are not re-proposed unchanged without
new evidence or user request [DORA_PROPOSAL mechanics]. Deciding on
a proposal AS-IS (accept, defer, reject, or leave AI-Proposed)
changes that same version's Dimension B state and creates NO
successor; only revising the relationship's terms (target, type, or
conditions) creates a successor version (R3, below). Multiple
independent proposals, in different Relationship Confirmation
States, may coexist for one item. No relationship transition ever
silently changes the item's Item Purpose State.

Purpose entity and acceptance lifecycle [USER_CONFIRMED principle — purpose mandatory/fundamental, provisional adoption, later reconfirmation, no action-energy consumption; mechanics DORA_PROPOSAL]: Purpose is a
first-class entity, not descriptive metadata. Every applicable item
has a mandatory purpose slot and supports links to purpose entities;
an explicit purpose relationship is not mandatory for every item or
action, and an absent relationship does not make the purpose slot
optional — the slot always exists, its value may remain
uninitialized, and uninitialized is neither Unknown / Deferred nor
Intentionally Unspecified. Goals, projects,
activities, events, and proposed actions may link to purpose entities;
recommendations/prioritization optimize toward the linked purpose
only when the item is eligible under R4 (Current disposition +
eligible Dimension C state + active item-purpose link, weighted
also by the item's Dimension A; below). A purpose statement itself has
a Purpose Acceptance Lifecycle, a third, distinct dimension:
AI-Proposed Purpose -> Provisionally Accepted (user adopts; usable for
planning/recommendations; explicitly NOT permanent commitment) ->
Explicitly Confirmed (user states this genuinely reflects their
intention); Deferred (user defers deciding on this purpose statement;
neither rejection nor acceptance, distinct from Dimension B Deferred),
Rejected, and Archived are lifecycle states; Revised
is the transition/event creating a successor version (history
preserved), not a lifecycle state. Three-dimension model (precise, no duplication):
Dimension A — Item Purpose State. Responsibility: whether/how the
item's own purpose is established and user-confirmed. Scope: one
mandatory purpose slot per applicable item; the slot's value may
remain uninitialized (no value yet) — this does not imply every item
already has an initialized purpose-state value. States ONLY: Unknown / Deferred; Intentionally
Unspecified; User-Confirmed Purpose. Complete Dimension A
transition table [DORA_PROPOSAL mechanics; every transition is an
explicit user act or a user-accepted classification — no AI action
changes A, and no transition erases history]:
- Uninitialized (slot exists, no value) -> Unknown / Deferred
  (user establishes deferral/discovery), -> Intentionally
  Unspecified (user chooses no purpose), or -> User-Confirmed
  Purpose (user confirms this purpose as this item's own purpose,
  with an active item-purpose link; this item-level act alone does
  not change Dimension C — R6). Establishing
  any value initializes the slot.
- Unknown / Deferred -> Intentionally Unspecified (user choice;
  prompt eligibility ends), -> User-Confirmed Purpose (user
  separately explicitly confirms own purpose). Within Unknown /
  Deferred, open-unknown <-> explicitly-postponed posture changes
  only by explicit user act (postpone with optional resurface
  point; reopen, or resurface point arriving makes the item
  prompt-eligible once without changing its value/posture until
  the user acts); posture is not a Dimension A value change and
  its history is preserved.
- Intentionally Unspecified -> Unknown / Deferred (user reopens
  discovery; prompt eligibility per facets), -> User-Confirmed
  Purpose (user later establishes and confirms a purpose; earlier
  unspecified period remains in history).
- User-Confirmed Purpose -> Unknown / Deferred (explicit user
  revision, e.g. revising to a merely provisional successor;
  confirmed period closed and preserved, linked purpose version
  frozen in history), -> Intentionally Unspecified (explicit user
  revision, below), -> User-Confirmed Purpose with a new linked
  version (explicitly confirmed revision; predecessor Superseded).
- No transition returns a slot to uninitialized: establishment is
  a historical fact. Correcting an erroneous entry is an audited
  data correction, not a state transition, and must not silently
  rewrite decision history.
User-Confirmed Purpose -> Intentionally Unspecified (R2): directly
permitted, but only as an explicit user revision stating the item
is henceforth intentionally without a specified purpose — never
inferred from inactivity, blanking a field, or AI judgment. The
previous confirmed-purpose period is closed (end-marked) and
retained in history linked to its purpose version, whose
Dimension C state stays frozen at Explicitly Confirmed (it WAS
confirmed for that period) and whose disposition is unchanged
unless a successor version is created (then Superseded); it is no
longer the item's actively linked purpose and must not influence
current recommendations for the item. Prompt eligibility becomes
no (Intentionally Unspecified is respected, no prompt). The item
may later establish a new purpose (Intentionally Unspecified ->
Unknown / Deferred or -> User-Confirmed Purpose with a new purpose
version/lineage) without erasing the earlier confirmed or
unspecified periods; each period remains separately visible in
history. This never silently downgrades or erases a previously
confirmed intention: history truthfully shows confirmation, then
the user's explicit later choice.
Initialization facets [DORA_PROPOSAL, Ryoma decision pending]:
Dimension A is stored/displayed as three separate facets —
(1) initialized? (yes/no), (2) value (one of the three states
above, only if initialized; otherwise none), (3) prompt-eligible?
(derived, never stored as a state). Mandatory-purpose principle
is satisfied because the slot always exists on every applicable
item; initialization of its value is a separate, user-controlled
step. Prompt eligibility (derived from value + item type + deferral
posture + resurface due): uninitialized -> no; Unknown / Deferred
open-unknown project/event -> yes (gentle, deferrable, digest/
review only); Unknown / Deferred explicitly-postponed -> no until
the user-chosen resurface point arrives or the user reopens it,
then yes once in digest/review; Unknown / Deferred captured
experience -> no clarification obligation (discovery only, and
paused while explicitly postponed); Intentionally Unspecified ->
no; User-Confirmed -> no.
Alternatives considered: (A, recommended) mandatory slot +
initialized flag + nullable value + derived eligibility — no
conflation, blank field never prompts, mandatory slot preserved.
(B) Auto-initialize Unknown / Deferred at creation — rejected as
recommendation: conflates empty field with established state and
would make every new item prompt-eligible. (C) Add Uninitialized
as a fourth Item Purpose State value — workable but mixes a
meta-facet into the value dimension and invites treating it as a
purpose meaning. Choosing among A/B/C is a Ryoma decision; this
document uses A provisionally and does not silently decide it.
Captured-experience initialization (v0.1.13 R1) [DORA_PROPOSAL
mechanics under working alternative A]: capturing an experience
creates the mandatory purpose slot UNINITIALIZED (initialized: no,
value: none, prompt-eligible: no). Capture is never silently
treated as establishing Unknown / Deferred, because capture
explicitly requires no explanation, classification, or purpose
decision, and no implicit user decision may be inferred from it.
The slot becomes initialized ONLY by an item-level user act that
names the value being established: (a) the user explicitly
establishes Unknown / Deferred for this item (e.g. "discover its
purpose later"); (b) the user chooses Intentionally Unspecified;
(c) the user confirms this item's own purpose (Dimension A
User-Confirmed Purpose, with an active item-purpose link to the
confirmed purpose version; R2); or (d) the user accepts an explicit
classification step that states the Dimension A value it will
establish. None of the following initializes Dimension A: capture
itself; an AI proposal; accepting, deferring, or rejecting a
relationship (Dimension B); adopting, deferring, rejecting, or
archiving a purpose statement (Dimension C); or confirming a
purpose statement in Dimension C without the item-level act in
(c). The same rule applies to goals/projects/events at creation:
creation creates the slot, not a value. AI retrospective discovery
may revisit uninitialized and Unknown / Deferred experiences
alike; revisiting, proposing, and relationship acceptance leave
Dimension A exactly as it was. Prompt eligibility: uninitialized
experience -> no; Unknown / Deferred experience -> no
clarification obligation (discovery only, paused while explicitly
postponed); Unknown / Deferred open-unknown project/event -> yes
(gentle, deferrable, digest/review only); explicitly-postponed
project/event -> no until its resurface point or reopening;
Intentionally Unspecified and User-Confirmed Purpose -> no. If Ryoma instead
chooses alternative B (auto-initialize Unknown / Deferred, Q17),
this paragraph must be revised by that decision; it is not
assumed here.
Dimension B — Relationship Confirmation State. Responsibility:
status of ONE connection between two items. Scope: one value per
relationship; many relationships per item coexist independently.
States ONLY: AI-Proposed; User-Accepted; User-Rejected; Deferred.
Superseded is NOT a Dimension B state (see version disposition
below). Transitions: AI-Proposed -> User-Accepted / User-Rejected
/ Deferred; Deferred -> User-Accepted / User-Rejected;
User-Accepted/Rejected are terminal for that proposal version
(change = new proposal/version, history preserved).
Successor rules (v0.1.13 R3) [DORA_PROPOSAL mechanics], aligned
with version disposition: the user's decision on a proposed
relationship AS-IS never creates a successor version —
accepting it moves the SAME version AI-Proposed -> User-Accepted
(disposition stays Current); deferring it moves the SAME version
AI-Proposed -> Deferred (Current; deferral is not acceptance and
the relationship is not an active link); leaving it undecided
leaves the SAME version AI-Proposed (Current, pending in the
proposal queue); rejecting it moves the SAME version ->
User-Rejected (Current, latest but inactive). Revisiting a
Deferred relationship likewise decides on the same version
(-> User-Accepted / User-Rejected) unless its terms change.
A successor version is created ONLY when the relationship's
terms are revised (different target, type, or conditions) or a
new relationship is proposed after a terminal state. The
predecessor then becomes Superseded immediately on successor
creation, its Dimension B state frozen exactly as it was, never
reactivating. The successor's initial Dimension B state follows
what the user actually expresses: User-Accepted only if the user
authors the revised terms AND accepts the revised relationship
(a user-authored/accepted successor), or explicitly accepts an
AI-reformulated revision; Deferred if the user revises or
receives a revision but defers deciding on it (a Deferred
successor is permitted and is simply the Current version in
Dimension B state Deferred — not accepted, not an active link);
AI-Proposed if AI reformulates the relationship awaiting the
user's decision — including when AI revises at the user's
instruction but the user has not yet accepted the result, since
instructing a revision is not acceptance. Exactly one Current
version per relationship lineage; disposition (Current/
Superseded) and Dimension B state remain orthogonal, so a
Current Deferred or User-Rejected version is latest-but-inactive,
never counted as accepted.
Dimension C — Purpose Acceptance Lifecycle. Responsibility:
acceptance maturity of ONE purpose statement (especially AI-originated).
Scope: one value per purpose statement/version, NOT per item and NOT
per relationship. Lifecycle states ONLY: AI-Proposed Purpose (pending
proposal, not a settled outcome); Deferred; Provisionally
Accepted; Explicitly Confirmed; Rejected; Archived. Dimension C
Deferred = user deferred deciding on THIS purpose statement/version;
distinct from Dimension B Deferred (deferring one relationship);
deferral is neither rejection nor acceptance, and a Deferred purpose
does not influence recommendations as accepted/confirmed.
User-authored undecided drafts (v0.1.14 R7) [DORA_PROPOSAL
mechanics]: purpose wording the user has authored or revised but
has not yet made a lifecycle decision on is a pre-version DRAFT,
not a purpose version. A draft has NO Dimension C lifecycle state
(in particular it is not Deferred, because Deferred requires an
explicit user choice to defer deciding), no Current/Superseded
disposition, no active item-purpose link, and no recommendation
influence; its provenance records user authorship and, for a
revision draft, the version it was drafted from. Workflow
constraint: a draft cannot exist as a purpose version until the
user makes an explicit lifecycle decision on it — adopt it
provisionally (becomes a version, C Provisionally Accepted),
explicitly confirm it as a statement (version, C Explicitly
Confirmed), explicitly defer deciding on it (version, C Deferred),
or discard it (no version is created; the draft may be retained in
history as discarded, never as an active proposal). An
AI-reformulated undecided successor is different: it is an
AI proposal awaiting the user, so it exists as a version in
C AI-Proposed Purpose. Authorship, AI proposal, and explicit user
decision thus remain distinguishable by provenance and lifecycle
semantics. "Revised" is
NOT a Dimension C lifecycle state and NOT a synonym for Superseded:
Revised names the user transition/event that creates a successor
version; Superseded is the resulting history disposition of the
predecessor (below). Direct confirmation rule (R3): two distinct user decisions on an
AI-proposed purpose must never be conflated — (1) adopting it for
use without explicitly confirming it as genuine intention yields
Provisionally Accepted only; (2) explicitly confirming that it
accurately represents the user's intention yields Explicitly
Confirmed directly, with NO forced Provisionally Accepted stage.
The same rule applies from Deferred. Conversely, ordinary adoption,
repeated use, or passage of time never upgrades a purpose to
Explicitly Confirmed. A user-authored purpose begins as an
undecided draft with no Dimension C state (R7); it enters the
lifecycle only by explicit decision — directly as Explicitly
Confirmed on explicit statement confirmation, as Provisionally
Accepted on adoption for use, or as Deferred only if the user
explicitly defers deciding. Confirmation scope (R6): a Dimension C
transition to Explicitly Confirmed confirms the statement/version
only; an item-level confirmation changes only that item's
Dimension A; neither implicitly performs the other, and one
gesture records both only when expressed intent explicitly covers
both scopes. Transitions:
AI-Proposed Purpose -> Provisionally Accepted (adoption only),
Explicitly Confirmed (direct explicit confirmation), Deferred
(decide later), Rejected, or Archived; Deferred -> Provisionally
Accepted, Explicitly Confirmed (direct explicit confirmation),
Rejected, or Archived when revisited, or --Revised event-->
successor version; Provisionally Accepted -> Explicitly Confirmed,
Deferred (reconsider later; does not erase provisional history),
Rejected, or Archived, or --Revised event--> successor version;
Explicitly Confirmed -> Archived, or --Revised event--> successor
version. Rejected/Archived are terminal for that version (change = new
version, history preserved).
Dimension C edge cases (v0.1.13 R5) [DORA_PROPOSAL mechanics]:
- Explicitly Confirmed: the user may NOT directly reject it
  (no Explicitly Confirmed -> Rejected transition) and may not
  defer it (no -> Deferred): rejection is the disposition of a
  proposal or provisionally adopted statement the user declines,
  and relabeling a genuinely confirmed intention as "Rejected"
  would falsify its history. The allowed decisions are instead:
  Archive it (same version -> Archived, disposition stays Current
  as latest-but-inactive; no successor created; history truthfully
  shows it was Explicitly Confirmed, then archived); revise it
  (--Revised event--> successor version; predecessor frozen at
  Explicitly Confirmed + Superseded immediately on successor
  creation; successor initial C by expression); or, at item level,
  unlink it from an item / change that item's Dimension A, which
  changes neither this version's C state nor its disposition.
  Distinguish rejecting a purpose (declining a statement not
  confirmed as one's intention) from revising/replacing a purpose
  (creating a successor) and from retiring a confirmed purpose
  (archiving). If the user states a confirmation was erroneous
  ("that was never my intention"), that is an audited correction
  of an erroneous entry, not a Rejected transition; its process
  is an open decision (Section 10 Q21), never a silent rewrite.
- Rejected: terminal for that version; no direct transitions out
  (not to Provisionally Accepted, Explicitly Confirmed, Deferred,
  or Archived). The only change is creating a successor/new
  version (revised wording or a fresh proposal); the Rejected
  predecessor then becomes Superseded immediately, frozen at
  Rejected, never actionable again. Successor initial C by
  expression/authorship (AI-Proposed Purpose if AI reformulates
  undecided; Deferred only if the user explicitly defers;
  Provisionally Accepted only if adopted; Explicitly Confirmed only
  on explicit statement confirmation; a user-authored undecided
  revision remains a pre-version draft and creates no successor
  yet — R7/R8).
  No successor is created by merely viewing or re-queuing the
  rejected version, and it is not re-proposed unchanged without
  new evidence or user request.
- Archived: terminal for that version; no direct un-archive or
  reactivation transition. Restoring an archived purpose means
  creating a successor version (wording may be reused); the
  Archived predecessor becomes Superseded immediately on successor
  creation, frozen at Archived. The successor's initial C
  reflects the user's actual expression: explicitly confirming
  the restored purpose as a statement -> Explicitly Confirmed;
  adopting it for use -> Provisionally Accepted; explicitly
  deferring -> Deferred; AI-reformulated undecided -> AI-Proposed
  Purpose; user-authored undecided -> pre-version draft, no
  successor created yet (R7/R8).
  Archiving itself creates no successor.
- Provisionally Accepted -> Rejected remains permitted (the user
  withdraws a provisional adoption before explicit confirmation);
  this is rejection of an unconfirmed statement, distinct from
  the prohibited direct rejection of an Explicitly Confirmed one. Generalized successor rule (R5), for every predecessor state
(AI-Proposed Purpose, Deferred, Provisionally Accepted,
Explicitly Confirmed, and also Rejected/Archived when a later
successor is created): revision versus adoption (v0.1.14 R8) —
changing the wording, by itself, expresses no lifecycle decision
and never implies provisional adoption, whatever the predecessor's
state. The successor's initial Dimension C state reflects only
what the user actually expresses: adopts the revised statement
for use -> Provisionally Accepted; explicitly confirms the revised
statement -> Explicitly Confirmed; explicitly defers deciding ->
Deferred; AI reformulated it and the user has not decided ->
AI-Proposed Purpose (a pending proposal version); user authored/
revised the wording and has not decided -> NO successor version
yet: the wording is a pre-version draft with no Dimension C state
(R7), the predecessor remains Current with its state and links
unchanged, and no disposition changes until the user makes a
lifecycle decision promoting the draft to a version (at which
point the successor is created with the C state that decision
expresses) or discards it. The predecessor becomes
Superseded IMMEDIATELY when a successor VERSION is created (not
when the successor is accepted, and not when a mere draft is
written), with its Dimension C state frozen exactly
as it was; it never becomes actionable again, even if the
successor is later Rejected/Archived — returning to old wording
requires creating a further successor version. A Rejected or
Archived predecessor is therefore never reactivated by revision. "Provisionally
Accepted" exists ONLY in Dimension C; it is NOT an Item Purpose
State. Reconciliation and confirmation scope (v0.1.13 R2)
[DORA_PROPOSAL mechanics]: adopting an AI purpose sets Dimension C
to Provisionally Accepted and may create an active item-purpose
link; it does not initialize or change Dimension A, which remains
whatever it was (uninitialized, or initialized Unknown / Deferred
if previously established). A Dimension C transition to
Explicitly Confirmed confirms exactly one thing: that this purpose
STATEMENT/VERSION accurately represents the user's intention as a
purpose statement. It does not confirm that statement as the
purpose of any particular item, and it never implicitly updates
the Dimension A state of items linked to the version — however
many items link to it. Setting one item's Dimension A to
User-Confirmed Purpose requires a separate item-level act: the
user explicitly confirms "this purpose is the purpose of THIS
item," together with an active item-purpose link between that
item and that purpose version (an active link is a
user-established or Dimension B User-Accepted item-purpose
relationship that has not been ended/unlinked; AI-Proposed,
Deferred, and User-Rejected links are not active). The two acts
may be performed together in one user gesture only if the gesture
explicitly covers both scopes (statement and this item); the
record must still distinguish them. An item-level confirmation
alone never sets Dimension C to Explicitly Confirmed, and a
statement confirmation alone never sets any item's Dimension A
(R6) — including when the version is linked to multiple items,
none of whose Dimension A values change until each item's own
item-level act. Confirming the statement for
one item does not confirm it for any other linked item: each
item requires its own item-level confirmation. Accepting a
relationship (B = User-Accepted) never changes A or C, except that
accepting an item-purpose link makes that link active (it still
does not set A to User-Confirmed Purpose). Intentionally
Unspecified and Unknown / Deferred remain valid; mandatory purpose
means the slot/state always exists and is visible, not that a value
or explicit relationship is forced or invented. Play/rest stands.

State-combination examples (A / B / C):
1. Newly captured experience, no proposals: A uninitialized
   (slot exists, value none, prompt-eligible no) / — / —. Capture
   alone establishes no Dimension A value (R1).
2. Experience + AI connection proposal: A uninitialized /
   AI-Proposed / —. Experience unchanged.
3. Experience + accepted connection: A uninitialized /
   User-Accepted / —. Relationship acceptance does not initialize
   A; still not item-confirmed. (If the user had previously
   established Unknown / Deferred for this experience, A remains
   Unknown / Deferred instead — equally unchanged by acceptance.)
4. Project adopts AI purpose: A unchanged (uninitialized, or
   initialized Unknown/Deferred if previously established) /
   active item-purpose link / Provisionally Accepted (linked
   purpose version). Usable, labeled, not permanent, A not
   User-Confirmed.
5. User explicitly confirms a purpose statement AND confirms it
   as this item's purpose (item-level act, active link):
   User-Confirmed Purpose / active link / Explicitly Confirmed.
   Statement confirmation alone would leave A unchanged (R2).
6. Play/rest item: Intentionally Unspecified / — / —. No prompt.
7. Two hypotheses, one accepted one deferred: A uninitialized
   (or previously established Unknown/Deferred) /
   User-Accepted + Deferred (two relationships) / —.
8. New project, empty purpose field: A uninitialized (value none,
   prompt-eligible no) / — / —. Neither Unknown / Deferred nor
   Intentionally Unspecified.
9. Purpose A revised to B: A-dimension unchanged by the revision
   itself (initialized Unknown/Deferred in this example, as
   previously established) / active link to B /
   A-version Provisionally Accepted + Superseded disposition,
   B-version Provisionally Accepted + Current disposition.
10. One purpose version, many items (R2): Purpose P, C Explicitly
    Confirmed, disposition Current. Project X: active link +
    item-level confirmation -> A User-Confirmed Purpose. Event Z:
    active link, no item-level confirmation -> A initialized
    Unknown / Deferred. Experience Y: only an AI-Proposed link ->
    A uninitialized. Confirming P changed none of X/Z/Y's A values
    by itself; only X's separate item-level act set A_X.

Version disposition: Current vs Superseded [DORA_PROPOSAL
mechanics] — ONE definition, used everywhere (R4): Current means
ONLY the latest version in its lineage, regardless of lifecycle
state; Superseded means a historical predecessor replaced by a
successor. Current does NOT mean active or actionable.
Actionability is determined independently by Dimension B/C state:
a Current purpose version in AI-Proposed Purpose or Deferred is a
pending/deferred proposal only; Provisionally Accepted is usable
at reduced labeled weight; Explicitly Confirmed is fully usable;
Rejected or Archived Current versions are inactive — excluded
from active proposal queues (shown only in history/decided views),
excluded from authoritative counts of accepted/confirmed purposes,
and excluded from recommendations — while remaining Current until
a successor is created, whereupon they become Superseded with
frozen state. Creating a successor to a Rejected/Archived Current
version is permitted and does not reactivate it. No third
disposition is needed: disposition (latest vs predecessor) and
lifecycle state (actionability) are orthogonal facets. Superseded
is a separate version/history disposition, orthogonal to
Dimensions A, B, and C. Every relationship-proposal version and
every purpose version has disposition Current or Superseded. It is neither a
Relationship Confirmation State nor a Purpose Acceptance
Lifecycle state. When the user revises a proposal/purpose, the
predecessor version's disposition becomes Superseded: preserved
with full provenance and its frozen B/C state for history, but
inactive — never independently actionable, never counted as
active, never influencing current recommendations. The revised
version is a NEW version with disposition Current (B: AI-Proposed
if AI reformulates awaiting decision, Deferred if the user defers
deciding on the revision, User-Accepted only if user
authors/accepts it — R3; C: Provisionally Accepted only if the
user adopts the revised purpose, Explicitly Confirmed only on
explicit statement confirmation, Deferred only on explicit
deferral, AI-Proposed Purpose if AI-reformulated undecided; a
user-authored undecided revision is a pre-version draft with no
disposition and supersedes nothing until promoted by a lifecycle
decision — R7/R8). Exactly one Current
version per lineage; no duplicate active proposals (a Current
Rejected/Archived version is latest-but-inactive, not active). Example: AI
proposes experience->interest X (B AI-Proposed, Current); user
revises to interest Y; X version = B AI-Proposed (frozen) +
disposition Superseded (history only), new Y relationship =
User-Accepted + Current (user authored/accepted the revised
relationship), experience A remains uninitialized (or previously
established Unknown / Deferred) — revision and acceptance do not
initialize A. Had the user instead accepted X as-is, deferred X,
or left X AI-Proposed, no successor would exist: the same X
version would simply be User-Accepted, Deferred, or AI-Proposed,
disposition Current in each case (R3).

Complete Dimension C revision example (Purpose A -> Purpose B):
1. AI proposes Purpose A for a project whose Dimension A the user
   has previously established as initialized Unknown / Deferred.
   A: C = AI-Proposed Purpose, disposition Current.
   Recommendations: A not authoritative.
2. User provisionally adopts A (active item-purpose link). A: C =
   Provisionally Accepted, Current. Project Dimension A remains
   initialized Unknown / Deferred (adoption does not change A).
   Recommendations may use A at reduced, labeled provisional
   weight.
3. User revises A into Purpose B wording. Revision alone adopts
   nothing (R8): B begins as a user-authored undecided draft (no
   Dimension C state, no disposition; A remains Current
   Provisionally Accepted and actively linked). The user then
   separately adopts B provisionally, promoting the draft to a
   purpose version (Revised event completed).
4. A: C state frozen at Provisionally Accepted for history,
   disposition Superseded — preserved, inactive, non-actionable,
   excluded from recommendations. A does not remain an active
   proposal.
5. B: C = Provisionally Accepted, disposition Current — the sole
   current purpose version, actively linked to the project.
   Project Dimension A still initialized Unknown / Deferred unless
   the user separately confirms B as this project's purpose
   (item-level act; then Dimension A = User-Confirmed Purpose for
   this project, while B's Dimension C state is unchanged by that
   act alone — R6). Confirming B as a statement alone
   (C Explicitly Confirmed) would leave Dimension A unchanged
   (R2/R6); both change together only on a gesture explicitly
   covering both scopes.
6. Recommendations for the project use only B (Current, actively
   linked) at reduced, labeled Provisionally Accepted weight (R4);
   A influences nothing current.
Revised (event creating successor) vs Superseded (predecessor's
history disposition) are thus distinct, non-duplicative terms.

Dimension A / C coordination [DORA_PROPOSAL mechanics]: Dimension A
answers only whether the ITEM's own purpose has been established
and user-confirmed for that item (slot initialized? value?
prompt-eligible?); Dimension C answers only the acceptance
maturity of ONE purpose statement/version. They change
independently except at explicit user acts with matching scope:
adopting a purpose statement (C Provisionally Accepted) leaves A
exactly as it was (uninitialized, or initialized Unknown /
Deferred if previously established); confirming the statement
alone (C Explicitly Confirmed) likewise leaves every linked
item's A unchanged; only explicitly confirming that purpose AS
THIS ITEM's purpose, with an active item-purpose link, sets that
one item's A to User-Confirmed Purpose — and that item-level act
alone does NOT change Dimension C (R6); Dimension C becomes
Explicitly Confirmed only by a statement-scope confirmation,
which likewise changes no item's A. One gesture may record both
only when the user's expressed intent explicitly covers both
scopes. Accepting a relationship (B) changes neither A nor
C, though accepting an item-purpose link makes that link active. During revision, the
predecessor's C state freezes and its disposition becomes Superseded,
the successor gets its own C state from what the user actually
expresses, and A follows the successor only as far as the user's
expression warrants (below) — responsibilities never merge.

Complete confirmed-purpose revision example (Purpose A -> B):
1. User explicitly confirmed Purpose A for a project. A-version:
   C = Explicitly Confirmed, disposition Current. Project Dimension A:
   initialized, User-Confirmed Purpose, prompt-eligible no.
   Recommendations use A at full confirmed weight.
2. Later user revises A into Purpose B wording. Revising alone
   adopts and confirms nothing (R8): if the user has not decided
   on B, B is a pre-version draft (no C state, no disposition) and
   A remains Current Explicitly Confirmed, actively linked, with
   Dimension A still User-Confirmed Purpose. In the branch below
   the user separately adopts B provisionally (promoting the
   draft to a version); other branches are defined in R9 below.
3. A-version: C frozen at Explicitly Confirmed (history truthfully
   shows it WAS confirmed), disposition Superseded — preserved,
   inactive, non-actionable, excluded from current recommendations.
   Confirmed history is never silently downgraded, rewritten, or erased.
4. B-version: initial C = Provisionally Accepted ONLY because the
   user separately adopted B for use without explicit final
   confirmation — never merely because the user revised the
   wording (R8). If the user instead explicitly confirms B as a
   statement, C = Explicitly Confirmed; if the user explicitly
   defers B, C = Deferred; if AI reformulated B undecided,
   C = AI-Proposed Purpose (pending-successor branch, R9); if the
   user remains undecided on their own wording, B stays a draft
   and no B-version exists yet. Once created, B-version disposition
   is Current, sole current version.
5. Project Dimension A: if B only provisionally accepted, A returns to
   initialized Unknown / Deferred (item purpose no longer user-confirmed
   in its current version; prompt-eligible per facets, gentle/deferrable,
   never interrupting execution) — the prior User-Confirmed period
   remains in history linked to A-version. If B is confirmed as a
   statement only (C Explicitly Confirmed) without item-level
   confirmation for this project, A likewise returns to initialized
   Unknown / Deferred (R2/R6). A remains User-Confirmed Purpose,
   now linked to B-version, only if the user explicitly confirms
   B as this project's purpose (item scope; that act alone does
   not change B's Dimension C state).
6. Recommendations for this project use only B, and only while B
   is Current, actively linked to the project, and eligible under
   R4 (provisional reduced/labeled; full only with A
   User-Confirmed Purpose for this item); A-version influences
   nothing current but remains visible in decision history.

Dimension A with a pending successor (v0.1.14 R9) [DORA_PROPOSAL
mechanics]: suppose an item's Dimension A is User-Confirmed Purpose
actively linked to confirmed Purpose A (C Explicitly Confirmed,
disposition Current), and a successor version B is created in a
pending Dimension C state — AI-Proposed Purpose (AI reformulated
the revision, user undecided) or Deferred (user explicitly deferred
deciding on B). Then: (1) A-version becomes Superseded immediately,
frozen at Explicitly Confirmed; the item's confirmed-purpose period
linked to A is closed (end-marked) and preserved in history —
never erased, downgraded, or rewritten. (2) The item's Dimension A
returns to initialized Unknown / Deferred (prompt-eligible per
facets for projects/events: gentle, deferrable, never interrupting
execution); B must never be represented as the item's current
User-Confirmed Purpose. The item is represented as "purpose under
revision: previously confirmed purpose A (historical); successor B
pending decision." (3) The active item-purpose link to A ends and
becomes historical; any link to B is pending/proposed, NOT an
active link, until the user adopts/confirms B and establishes the
link. (4) Recommendation eligibility: neither version influences
recommendations for this item — A is Superseded, B is pending
(AI-Proposed Purpose/Deferred are never eligible, R4) — being the
newest version confers nothing. (5) Later outcomes follow the
user's actual decision: adopting B provisionally with an active
link leaves Dimension A initialized Unknown / Deferred and B
eligible at reduced labeled weight; confirming B as a statement
only (C Explicitly Confirmed) likewise leaves Dimension A
Unknown / Deferred (reduced/labeled, Q22); confirming B as this
item's purpose (item scope, active link) restores Dimension A
User-Confirmed Purpose now linked to B, without by itself changing
C (R6); rejecting/archiving B leaves Dimension A Unknown /
Deferred (or Intentionally Unspecified if the user so chooses)
with no automatic restoration of A-version — returning to A's
wording requires a further successor version and fresh decisions.
Contrast the draft branch (R7/R8): if B is only user-authored
undecided wording, no successor version exists, A remains Current
Explicitly Confirmed and actively linked, Dimension A remains
User-Confirmed Purpose, and recommendations continue under A until
the user promotes or discards the draft. The same pending-successor
rule generalizes across predecessor states: a pending successor
never sets Dimension A to User-Confirmed Purpose; if Dimension A
was User-Confirmed Purpose tied to the predecessor it closes to
initialized Unknown / Deferred as above, otherwise Dimension A is
unchanged by the pending successor.

Shared purpose versions and revision scope (v0.1.15 R9)
[DORA_PROPOSAL mechanics]: the rules above describe one item.
When the predecessor purpose version P is linked to MULTIPLE
items, creating a successor first requires an explicit REVISION
SCOPE, because the two scopes have different blast radii and the
user's intent must never be inferred:
(1) ITEM-SPECIFIC revision — "change the purpose for THIS item":
the successor B is created in a NEW purpose lineage belonging to
that item's revision (provenance records it was forked from P);
P remains Current in its original lineage with its Dimension C
state unchanged. Only the initiating item is affected: its active
link to P ends (historical for that item), its Dimension A and
eligibility then follow B exactly as in the single-item rules
(pending/provisional B: A returns to / remains initialized
Unknown / Deferred, prior item-confirmed period closed and
preserved; B confirmed as this item's purpose: A User-Confirmed
Purpose linked to B; statement-only confirmation of B: A
unchanged by that act). Every OTHER item linked to P is wholly
unchanged — its Dimension A (including User-Confirmed Purpose
tied to P, which remains valid because P is still Current and
actively linked for that item), its active link, and its
recommendation eligibility continue exactly as before. An
item-specific revision never supersedes, archives, rejects, or
relabels the shared statement.
(2) SHARED statement revision — "change this purpose statement
itself": the successor B is created in P's OWN lineage; P becomes
Superseded immediately on B's creation, frozen at its Dimension C
state, for ALL items. Consequences apply per linked item, with
no exceptions and no silent carry-over: every active item-purpose
link to P ends and becomes historical (the period each item
served under P is preserved); NO item retains an apparently
active User-Confirmed Purpose tied to Superseded P — each item
whose Dimension A was User-Confirmed Purpose via P has that
confirmed period closed (end-marked, preserved, truthfully
historical) and its Dimension A returns to initialized
Unknown / Deferred, represented as "purpose under revision:
previously confirmed purpose P (historical); successor B
[pending / provisionally accepted / statement-confirmed]
awaiting this item's decision"; items whose A was uninitialized,
Unknown / Deferred, or Intentionally Unspecified keep that A
value (a shared revision initializes and changes nothing for
them), though their link to P likewise ends historical and any
eligibility via P ends. Links to B begin PENDING for every item,
never active: B becomes eligible for an item only when an active
item-purpose link to B is established for that item (user-
established or Dimension B User-Accepted) AND B's Dimension C
state is eligible (R4), weighted by that item's Dimension A —
full weight only after that item's own item-level confirmation
of B. Adopting or confirming B as a statement (Dimension C)
relinks no item and confirms no item (R2/R6). A user gesture that
explicitly also instructs relinking named items (or all formerly
linked items) may establish those active links as a separately
recorded link-scope act, but it still confirms no item's
Dimension A; previously confirmed items remain initialized
Unknown / Deferred at reduced/labeled weight until each item's
own confirmation. Rejecting/archiving B afterward restores
nothing automatically for any item; returning to P's wording
requires a further successor and fresh per-item decisions.
(3) AMBIGUOUS scope: if the user's expressed intent does not
establish whether the revision is item-specific or shared, NO
successor version is created and nothing is superseded: the
wording remains a pre-version draft (R7/R8), P stays Current and
actively linked for all items, and scope is clarified in a
digest/review context — never by interrupting execution, and
never defaulted silently to the wider (shared) scope. The
initiating context (e.g. editing from one item's card) may be
shown as a labeled suggestion of item-specific scope, but it is
not itself the decision.
In both scopes the successor's initial Dimension C state follows
only what the user expresses (R8), and a draft supersedes nothing
in either scope until promoted by a lifecycle decision that also
states its scope.

Recommendation eligibility (v0.1.13 R4) [DORA_PROPOSAL mechanics]:
eligibility is judged per ITEM, never from the purpose version
alone. A purpose version may influence recommendations for a
given item only when ALL of the following hold together:
(i) disposition Current (Superseded versions never influence
current recommendations for any item);
(ii) Dimension C state Provisionally Accepted or Explicitly
Confirmed (AI-Proposed Purpose and Deferred are hypotheses/pending
only, labeled, never authoritative; Rejected and Archived never
influence, Current or Superseded; a pre-version undecided draft
with no Dimension C state never influences, R7); and
(iii) an ACTIVE item-purpose link between that item and that
version exists (user-established or Dimension B User-Accepted and
not ended/unlinked). An absent link, an AI-Proposed link, a
Deferred link, a User-Rejected link, or an ended/unlinked link
makes the item ineligible, even if the version is Current and
Explicitly Confirmed: version validity is not item-level
relationship eligibility.
Weight, when eligible, also depends on the item's Dimension A:
full confirmed weight only when the item's A is User-Confirmed
Purpose for that version (item-level confirmation, R2);
Provisionally Accepted versions weigh reduced and labeled; an
Explicitly Confirmed version actively linked to an item whose A
is uninitialized or initialized Unknown / Deferred (statement
confirmed, item purpose not confirmed) weighs reduced and labeled
as such, never full [DORA_PROPOSAL weighting; Q22]. An item whose
A is Intentionally Unspecified is not eligible for purpose-based
recommendations for that item; any lingering active link is an
inconsistency to surface to the user, never silently fixed or
silently used. Unlinking a purpose from one item ends only that
item's link: it does not change the version's Dimension C state
or disposition, and does not affect its links to, or eligibility
for, other items, which are judged by their own A values and link
states. Disposition Current alone, and Current + Explicitly
Confirmed alone, never confer eligibility for any item.
Shared-version consequence (v0.1.15 R9): after a shared
statement revision, the Superseded predecessor confers eligibility
on NO item, including items that did not initiate the revision
and previously held User-Confirmed Purpose via it — their
confirmed period is historical interpretation only, never current
eligibility. After an item-specific revision, the shared
predecessor remains Current and continues to confer eligibility
on the other items exactly as before; only the initiating item's
eligibility is re-judged against its forked successor.

End-to-end examples (R1-R9; A = Dimension A, B = Dimension B,
C = Dimension C, D = disposition):
E1 AI proposal -> provisional -> explicit: project A initialized
Unknown/Deferred (previously established by the user); AI Purpose
P (C AI-Proposed Purpose, D Current); user adopts for use with an
active item-purpose link -> C Provisionally Accepted, A still
Unknown/Deferred, reduced labeled weight (R4); at an AI-chosen
independent reflection moment user explicitly confirms P as this
project's purpose (statement + item-level scopes) -> C Explicitly
Confirmed, A User-Confirmed Purpose, full weight. Confirming the
statement alone would have left A Unknown/Deferred and weight
reduced/labeled (R2/R4).
E2 Direct explicit confirmation: AI Purpose P (C AI-Proposed
Purpose, D Current); user states it genuinely represents their
intention AND confirms it as this item's purpose, with an active
link -> C Explicitly Confirmed directly (no provisional stage),
A User-Confirmed Purpose. Mere adoption would have left C
Provisionally Accepted and A unchanged; statement-only
confirmation would have left A unchanged as well.
E3 Confirmed A revised to B, then adopted provisionally: Purpose A
C Explicitly Confirmed D Current, item A User-Confirmed Purpose;
user revises wording to B (draft only; nothing changes yet, R8),
then separately adopts B provisionally -> A-version frozen
Explicitly Confirmed + Superseded, B C Provisionally Accepted
D Current, item A returns to initialized Unknown/Deferred, prior
confirmed period preserved, recommendations use B only at
provisional weight.
E4 Confirmed A revised to B, both scopes explicitly confirmed: as
E3 but the user's gesture explicitly covers both scopes — B as a
statement and B as this item's purpose -> B C Explicitly Confirmed
D Current, item A remains User-Confirmed Purpose now actively
linked to B, A-version frozen Explicitly Confirmed + Superseded,
recommendations use B fully for this item. (Item-scope confirmation
alone would leave B's C state unchanged, R6; statement-scope
confirmation alone would return item A to initialized
Unknown/Deferred and B would weigh reduced/labeled for the item.)
E5 Changed to Intentionally Unspecified: item A User-Confirmed
Purpose, actively linked to Purpose P (C Explicitly Confirmed,
D Current); user explicitly revises item to Intentionally
Unspecified and unlinks P from this item -> A Intentionally
Unspecified, prompt-eligible no, confirmed period
closed/preserved. P itself is unchanged: it remains C Explicitly
Confirmed and D Current (unlinking one item neither archives,
rejects, nor supersedes the version), and its links to other
items are unaffected — for those items eligibility is judged by
their own A values and active links (R4). For THIS item, P is no
longer eligible despite being Current + Explicitly Confirmed,
because the item-purpose link has ended and A is Intentionally
Unspecified. Later user may establish a new purpose for the item
without erasing history.
E6 Deferred purpose -> later decision: AI Purpose P deferred by
user -> C Deferred, D Current, item A unchanged (uninitialized or
previously established Unknown/Deferred), no recommendation
influence as accepted; later user either adopts with an active
link (C Provisionally Accepted, A unchanged), explicitly confirms
both scopes — P as a statement and as this item's purpose
(C Explicitly Confirmed, A User-Confirmed Purpose) — rejects, or
archives — deferral was
neither acceptance nor rejection, and statement-only confirmation
would leave A unchanged.
E7 Rejected/Archived latest -> successor: Purpose P C Rejected (or
Archived), D Current (latest but inactive: no queue/count/
recommendation influence); user/AI creates successor Q -> P frozen
Rejected/Archived + Superseded immediately, Q D Current with
initial C by expression (AI-Proposed Purpose if AI reformulated
undecided, Deferred only if user explicitly deferred,
Provisionally Accepted only if adopted, Explicitly Confirmed only
on explicit statement confirmation; user-authored undecided
wording stays a draft and creates no successor yet, R7/R8); P
never reactivates even if Q is later rejected.
E8 Captured experience relationship: experience captured, A
uninitialized; AI proposes connection to interest (B AI-Proposed,
D Current); user accepts as-is -> same version B User-Accepted,
D Current, no successor (R3); experience A remains uninitialized,
original expression preserved, no C purpose created or confirmed
by relationship acceptance alone. Only a later item-level user
act establishes A (Unknown / Deferred, Intentionally Unspecified,
or User-Confirmed Purpose).
E9 One confirmed version, many items (R2/R4): Purpose P, C
Explicitly Confirmed, D Current. Project X: active link +
item-level confirmation -> A_X User-Confirmed Purpose, P eligible
for X at full weight. Event Z: active link, no item-level
confirmation, A_Z initialized Unknown / Deferred -> P eligible
for Z only reduced/labeled. Experience Y: AI-Proposed link only,
A_Y uninitialized -> P not eligible for Y at all. Confirming P
updated no item's A by itself.
E10 Dimension B decisions and successors (R3): AI proposes
relationship R (B AI-Proposed, D Current). Deferring R as-is ->
same version B Deferred, D Current, not an active link, no
successor. Later revising R's target to R' and deferring R' ->
R frozen Deferred + Superseded, R' B Deferred + D Current (a
Deferred successor, not acceptance). Later accepting R' as-is ->
same R' version B User-Accepted, D Current, no further successor.
E11 Confirmation scope (R6): Purpose P (C Provisionally Accepted,
D Current) actively linked to Projects X and Z. User confirms P as
X's purpose only (item scope) -> A_X User-Confirmed Purpose; P's C
state remains Provisionally Accepted; A_Z unchanged. Later user
confirms P as a statement only -> C Explicitly Confirmed; A_Z still
unchanged until Z's own item-level act. A gesture explicitly
covering both scopes for Z would record both acts separately.
E12 User-authored undecided draft (R7): user writes purpose wording
W for a project and stops without deciding -> W is a pre-version
draft: no C state (not Deferred), no disposition, no active link,
no recommendation influence, project Dimension A unchanged. User
later explicitly defers W -> W becomes a version, C Deferred,
D Current. Had the user instead adopted W, C would be Provisionally
Accepted; explicitly confirmed W as a statement, C Explicitly
Confirmed; discarded W, no version would exist.
E13 Revision is not adoption (R8): Purpose A C Provisionally
Accepted D Current, actively linked, item Dimension A initialized
Unknown/Deferred. User edits A's wording into B and does nothing
else -> B is an undecided draft; A remains Current Provisionally
Accepted and actively linked; recommendations continue under A at
provisional weight; B influences nothing. Only when the user
adopts B does B become a version (C Provisionally Accepted,
D Current) and A become Superseded frozen.
E14 Confirmed A replaced by pending successor (R9): item Dimension
A User-Confirmed Purpose, actively linked to Purpose A
(C Explicitly Confirmed, D Current). AI reformulates a successor B
(user undecided) -> B version C AI-Proposed Purpose D Current;
A-version frozen Explicitly Confirmed + Superseded; confirmed
period closed and preserved; item Dimension A returns to
initialized Unknown/Deferred, represented as purpose under
revision; active link to A ends historical, link to B pending not
active; neither A nor B influences recommendations for the item.
Same result if the user instead explicitly defers B (C Deferred).
B later adopted provisionally with an active link -> reduced
labeled weight, Dimension A still Unknown/Deferred; B confirmed
for this item (item scope) -> Dimension A User-Confirmed Purpose
linked to B, C unchanged by that act alone.
E15 Shared purpose version, two linked items, one initiates
revision (v0.1.15 R9): Purpose P (C Explicitly Confirmed,
D Current) is actively linked to Project X and Project Z; both
items have their own item-level confirmations, so A_X and A_Z are
each User-Confirmed Purpose and P is eligible for both at full
weight. X's user revises the purpose FOR X ONLY (item-specific
scope stated) and separately adopts successor B provisionally:
B is created in a new lineage forked from P (C Provisionally
Accepted, D Current in its lineage); P remains C Explicitly
Confirmed, D Current in the shared lineage. For X: active link
to P ends historical, confirmed period under P closes and is
preserved, A_X returns to initialized Unknown / Deferred, B is
eligible for X only at reduced labeled provisional weight via its
active link. For Z: nothing changes — A_Z remains User-Confirmed
Purpose tied to still-Current P, link stays active, P remains
eligible for Z at full weight. Contrast the shared-scope branch:
had the user instead explicitly revised the STATEMENT P itself
into B (say B explicitly deferred, C Deferred, D Current in P's
lineage), P would become Superseded frozen Explicitly Confirmed
for both items; both active links to P would end historical;
both confirmed periods would close and be preserved; A_X and A_Z
would each return to initialized Unknown / Deferred ("purpose
under revision"); links to B would be pending, not active; and
neither P nor B would influence recommendations for X or Z.
Later, Z's user establishes an active link to B and confirms B as
Z's purpose (item scope) while X does nothing: Z alone returns
to A_Z User-Confirmed Purpose linked to B (B's C state unchanged
by that act alone, R6; full weight for Z only once B's C state is
also eligible under R4), and X remains Unknown / Deferred with B
ineligible for X. Had revision scope been ambiguous, B would
have stayed a draft and P would have remained Current and active
for both items until scope was stated.
E16 Explicit deferral posture (v0.1.15): Project Q's Dimension A
is established Unknown / Deferred, open-unknown posture; a gentle
clarification prompt appears in the weekly Changed Digest (not
during execution). The user dismisses it once: posture remains
open unknown, Q stays prompt-eligible at the next digest cadence
(Q11). At a later digest the user explicitly chooses "decide
later — resurface after the live event" : A_Q remains initialized
Unknown / Deferred, posture becomes explicitly postponed with
that resurface condition, and Q receives no further purpose
prompts and no purpose-discovery resurfacing meanwhile, while
work on Q proceeds unblocked. After the event, Q resurfaces once
in the digest; the user postpones again with no resurface point,
so Q thereafter appears only passively in user-opened review
until reopened. At no point was Q Intentionally Unspecified, and
inactivity alone would have changed nothing.

Provisional adoption, personal conviction, learning, and
embodiment (v0.1.15.2; terminology clarified v0.1.15.3)
[USER_CONFIRMED principles; mechanics DORA_PROPOSAL]:

Terminology — concept vs formal state (v0.1.15.3): "provisional
adoption" (lowercase, conceptual) is the general principle that a
person may deliberately take up an externally encountered or
AI-suggested value, knowledge item, skill, habit, method, or way
of thinking for exploration, practice, and personal examination
without yet personally confirming it. "Dimension C Provisionally
Accepted" (capitalized, formal) is one lifecycle state in the
Purpose Acceptance Lifecycle and applies only to a purpose
statement/version represented in that lifecycle. The concept does
not create the formal state: a standalone adopted value, skill,
habit, knowledge item, or method does not automatically become a
Dimension C entity, receive a Dimension C state, or enter purpose
recommendation weighting; it does so only if/when it is explicitly
represented as a purpose statement/version under the existing
rules. Conversely, a purpose statement in Dimension C
Provisionally Accepted is one formal instance of the general
concept. Personal conviction (values/intentions) and embodied
capability (learning/skills) remain distinct user-declared
outcomes; neither is inferred from the other, and neither is a
Dimension C state. How provisional adoption and personal
confirmation of standalone values, knowledge, habits, and methods
are represented and surfaced, independently of the formal purpose
lifecycle, is an unresolved Ryoma decision (Section 10 Q27); no
representation is decided here.

Two distinct maturation models. They run in parallel, may inform
each other through explicit links, and must never be merged into
one lifecycle or one score:

1. Values/intentions maturation — "do I stand behind this?"
   External encounter (a value, purpose, or intention met from
   other people, culture, or AI suggestion) or provisional
   adoption -> personal examination (trial, lived experience,
   reflection on essence and personal relevance) -> explicit
   personal conviction. Personally confirmed values/intentions
   are evidence of strong personal conviction. Adopted external
   or AI-suggested values remain provisionally adopted in the
   conceptual sense until the user explicitly confirms them; only
   when represented as a purpose statement/version is that formal
   state Dimension C Provisionally Accepted (standalone values do
   not automatically become Dimension C entities, Q27); time passing,
   repeated use, or successful practice never upgrades them
   silently. Direct explicit confirmation without a provisional
   stage remains possible when the user genuinely so states
   (R3); ordinary adoption is never treated as confirmation.
   Examination may also end in revision (successor), deferral,
   rejection, or archiving under the existing Dimension C rules.
2. Learning/skill development — "can I actually do this, in my
   own way?" Encounter a method, idea, or skill -> provisionally
   adopt it for trial -> practice in real situations -> reflect
   on results and limitations -> adapt and integrate it
   (personalizing the method; adaptation creates a successor
   version, original preserved) -> embody it as flexible,
   independent capability: usable without copying the source,
   adaptable to new situations, and variable at will. This
   applies to knowledge, skills, habits, methods, and ways of
   thinking, not only to values and purposes.

Provisional adoption is constructive in both models: a deliberate
starting point for experimentation that lets the user discover
what is essential in an idea and how it relates to them
personally. It is not a low-value, invalid, or merely uncertain
state, and the UX must not present it as a defect to be cleared.
Equally, it is not confirmation and not mastery, and must stay
labeled as provisional wherever it influences recommendations
(existing R4 weighting for purposes is unchanged).

Non-linearity: the learning progression is illustrative, not a
mandatory sequence. Stages may be skipped, repeated, paused
indefinitely, resumed, or revisited; a method may be revised,
replaced by another method for the same capability, set aside, or
rejected after practice; apparent regression (e.g. embodied in
one context, still practicing in another) is representable
without penalty or shame framing. The same holds for values
maturation: conviction may deepen, be re-examined, or be revised
through the existing successor/history rules; earlier confirmed
periods remain preserved (R5/R9) and are never silently erased.

Independence rules (hard): confirming a purpose (Dimension A
item-level and/or Dimension C statement-level, R6 scopes) does
not imply mastery of its means, and no learning stage advances
automatically because a purpose was confirmed. Mastering or
embodying a skill does not imply endorsing the values associated
with it, its source, or its teacher, and no Dimension A/B/C state
changes automatically because practice succeeded. A user may
embody a method while its associated purpose remains
Provisionally Accepted, Unknown / Deferred, or even rejected;
conversely a purpose may be Explicitly Confirmed while every
means for it is still at encounter/trial stage. Learning stage
is therefore not a Dimension A value, not a Dimension B state,
and not a Dimension C lifecycle state; if represented, it is a
separate record linked to items/purposes, with its own provenance
(evidence of practice vs the user's own judgment kept distinct).
Whether/how learning stage is represented in product surfaces,
its stage names, and what evidence may be shown are open Ryoma
decisions (Section 10 Q25-Q26); no representation is decided
here, and nothing in this section authorizes implementation.

AI role: support discovery (surfacing methods/ideas as labeled
hypotheses), prepare practice opportunities (materials, setups,
smallest next trial) before action, stay out of the way during
execution, and support reflection and adaptation afterward in
digest/review contexts at AI-chosen appropriate independent
moments. Reflection questions are never attached to individual
execution actions, never block practice, and must not consume
action energy; pauses and set-asides are respected without
nagging, streak pressure, or mastery theater unless the user
explicitly wants such mechanics. AI may propose that evidence
suggests adaptation or embodiment, as a labeled hypothesis for
the user to accept, revise, defer, or reject; embodiment and
personal conviction are the user's acts to declare, never AI
inferences applied silently.

Example E17 (FICTIONAL; both models, independent): a guitarist
encounters an AI-suggested practice method tied to a suggested
purpose "become a reliable live performer". They provisionally
adopt both: purpose statement C Provisionally Accepted (not
personal conviction), method at trial stage. Weeks of real
practice and reflection lead them to adapt the method into their
own variant (successor; original preserved) and eventually to
use it flexibly without the source — embodied capability — while
the purpose itself still remains Provisionally Accepted, because
they have not explicitly confirmed it as their own intention.
Later, at a review moment (not during practice), they examine
the purpose and explicitly confirm the statement (C Explicitly
Confirmed); that confirmation changes no learning stage, and
had they instead rejected the purpose, the embodied method would
remain theirs to use for other purposes. Item-level Dimension A
for any project still changes only by its own item-level act
(R2/R6), and recommendation eligibility still follows R4.

Reflection timing and action energy [USER_CONFIRMED principle;
DORA_PROPOSAL mechanics]: reconfirmation of provisionally accepted
purposes is AI-initiated at an appropriate independent moment —
never automatically attached to a related human action, never
interrupting execution. Reflection and execution are separate
modes: during execution the system helps act; reflection surfaces
in digest/review contexts (Home changed digest, Agents queue,
periodic review), batched, dismissible, deferrable, with an
interruption budget. Recommendation influence follows R4
eligibility per item: provisional purposes weigh reduced and
labeled; explicitly confirmed purposes weigh fully only for items
whose Dimension A is User-Confirmed Purpose for that version with
an active link; conflicts between
purposes are shown as trade-offs for user decision, never silently
optimized away. Purpose revision propagates as versioned change:
linked items keep history of which purpose version they served;
AI proposes re-linking, user confirms; nothing rewrites past
decision history.

Design [DORA_PROPOSAL]:
- Where a confirmed or suggested connection exists, a card may show a
  one-line purpose chain:
  task -> project purpose -> interest -> value/growth direction.
  Collapsed by default; one tap expands. No reflection homework.
- Home balances horizons: Today (short), This season (medium),
  Direction (long) — proportions user-adjustable.
- AI prompts, sparingly: "Why this now?" "What larger purpose does
  this serve?" "Another approach to the same purpose?" "An opportunity
  you haven't considered?" — as dismissible suggestion cards, never
  blocking dialogs.
- Neglect signal: if medium/long items untouched while short tasks
  churn, Home resurfaces one — weekly digest, not push. [ASSUMPTION]
- Purpose links follow the three dimensions above; AI-Proposed
  relationships are dashed suggestions until User-Accepted;
  Uninitialized and Unknown / Deferred items stay open for
  discovery; Intentionally Unspecified items stay unspecified.

Deferred Purpose Discovery [USER_CONFIRMED core principle]: purpose
continuity also runs backward in time. Captured experiences whose
purpose slot is uninitialized, and those whose Item Purpose State
the user has established as Unknown / Deferred, are revisited by
AI, which
identifies possible connections to existing interests and values,
skills and capabilities, other experiences and recurring patterns,
and projects, goals, and possible future directions. Every such
connection is a labeled hypothesis whose Relationship Confirmation
State is AI-Proposed; the user accepts, revises, defers, or rejects
each (User-Accepted / Deferred / User-Rejected; a revised proposal
returns as a new AI-Proposed relationship [DORA_PROPOSAL mechanics]).
Required example, used throughout this document: an emotionally
meaningful experience is captured; its mandatory purpose slot is
uninitialized (capture establishes no Dimension A value, R1); AI
proposes a connection to an existing interest; that relationship
is AI-Proposed; the user accepts the relationship as-is; that
same relationship version becomes User-Accepted (no successor,
R3); the original experience's slot remains uninitialized unless
the user separately performs an item-level act establishing its
Dimension A value (Unknown / Deferred, Intentionally Unspecified,
or — only on confirming its own purpose — User-Confirmed Purpose).
The proposal or acceptance of a relationship must never silently
change the item's own Item Purpose State, original expression, or
provenance. Life Engine remains purpose-oriented at the system
level — deferred discovery does not make purpose optional; it
sequences discovery after resonance.

Example (FICTIONAL): answering email (short) -> client project
(medium) -> independent craft career (long) -> value: autonomy.
Seeing the chain once makes the email feel chosen, not imposed.

---

## 4. Values and perspectives as first-class concerns

[USER_CONFIRMED direction] Values, perspectives, motivations, meaning are
designed-for, not metadata.

- Three labeled layers everywhere:
  1. User-stated facts/intentions (verbatim preserved).
  2. Observed patterns (AI, with evidence: "3 sessions this month").
  3. AI hypotheses/suggestions (clearly marked, confirm/dismiss).
- AI proposes interpretations and alternatives; never declares motives
  as facts.
- Values panel per interest/project; conflicts shown neutrally.
- Perspective switcher: view a project through value lenses
  (growth, income, relationships, play) to see trade-offs. [DORA_PROPOSAL]

Conviction vs provisional adoption (v0.1.15.2; terminology
clarified v0.1.15.3) [USER_CONFIRMED]:
the three layers above must also distinguish where a value stands
for the user personally. A value/intention the user has personally
confirmed is evidence of strong personal conviction and is shown
as such, in the user's own expression. A value adopted from
outside (other people, community patterns, AI suggestion) is
provisionally adopted (conceptual principle) until explicit
personal confirmation — formally Dimension C Provisionally
Accepted only if represented as a purpose statement/version, not
automatically for a standalone value (Q27) — even
if the user uses it daily or has embodied associated skills; it
is labeled provisional, presented as a constructive exploration
stage — examining essence and personal relevance — never as an
inferior or invalid state, and never silently promoted by usage,
practice success, or community popularity. Values maturation
(encounter/provisional adoption -> personal examination ->
explicit personal conviction) and learning/skill development
(encounter -> trial -> practice -> reflection -> adaptation ->
embodied capability) are distinct models (Section 3): the values
panel shows conviction status, not skill mastery, and skill
embodiment never implies endorsement of associated values.

---

## 5. Personal desire before social translation

[USER_CONFIRMED direction] Explicit product capability: "Translation &
Alignment Assistance" — OPTIONAL. Translation is one way to create
connections, not the goal of every personal desire. The user may keep
an interest entirely personal, explore possible social value,
translate it into a social/professional format, or reject the
proposed translation. Original expression and personal values are
preserved throughout.

Non-linear assistance (not a pipeline): every stage is optional, in
any order, and the user may stop, defer, or reject at any stage.
- Receive: capture private thoughts/desires/drives/strengths/values
  in original expression. No social-format requirement at capture.
- Understand: AI reflects back understanding; user corrects.
- Structure/translate: AI helps express it in useful existing
  formats (project proposal, message, portfolio, price, schedule).
- Social value: AI identifies possible connections to broader value.
- Alignment: explore communication and adjustment together.
- Preserve distinction: user's own values vs external expectations
  always labeled separately. AI must not silently overwrite user
  values with assumed social norms. [Hard rule]
Stopping after Receive, indefinitely, is a complete and respected
outcome.

Example (FICTIONAL): "I just want to play weird sounds alone forever"
-> received as-is -> structured as sound-exploration interest ->
translated optionally into a small workshop others value -> user
chooses how much social form to adopt, or none.

Privacy: raw desire layer is private by default; translation outputs
are separate records; sharing each layer is independently scoped.

---

## 6. Dashboard (Home) concept

Retained from v0.1: Resume card first; Today; Attention/blocked;
Agent-ready; Changed digest; Interests pulse. Additions in v0.1.8:
horizon balance (short/medium/long), template switcher, customization
entry. All sample content in wireframes is FICTIONAL.

Desktop and mobile have EQUAL product importance [USER_CONFIRMED].
Equal importance does NOT mean identical layouts or interactions;
platform-specific optimization is allowed and expected, and neither
platform is secondary. Core information and capabilities must remain
equivalently accessible on both. 390px is a validation width for
phone checking, not evidence mobile is primary.
Desktop: left rail + multi-column, keyboard capture, side-by-side
compare. Mobile: bottom bar, one column, thumb actions. Same cards,
equivalent core information/capabilities and approval payloads;
layouts/interactions may differ by platform. No core capability
exclusive to one device class.

---

## 7. Community learning and circulation

[USER_CONFIRMED direction: learn from others and adapt] Forum-like area [DORA_PROPOSAL mechanics], optional sharing only.

Shareable: View template usage, customizations, workflows, concrete
examples/outcomes, discovered patterns.
Permission model [DORA_PROPOSAL mechanics]: sharing does not authorize
every reuse. Per shared item, specify: (a) what is shared; (b) whether
reuse to generate AI suggestions for other users is permitted;
(c) attribution requirements; (d) how permission can be changed or
revoked. Revocation stops future use; already-delivered suggestions
may not be retractable (disclosed limitation). Reuse for generating
recommendations/suggestions for other users is distinct from AI model
training: permission for recommendation generation does NOT imply
permission for model training; model training requires separate
explicit consent, per item or per clearly scoped collection.
Never shared by default: private data and raw desires remain excluded
unless that specific content is explicitly authorized.

Cycle: personal expression/use -> reflection/customization ->
optional sharing -> learning from others -> AI-suggested adaptations
-> further personal growth.

AI learns patterns from shared variants and suggests adaptations to
individuals; suggestions remain unconfirmed until accepted. Community
patterns never override personal values (Section 5 hard rule applies).

Examples (FICTIONAL):
1. A musician shares a practice-focused Projects variant; a language
   learner adopts its session structure.
2. A parent shares a Home variant balancing family horizons.
3. AI notices many users pin "cooling interests" weekly; suggests it.

Open design choices: moderation, identity/anonymity, template
versioning, quality signals — see Section 10.

---

## 8. Information Architecture

One shared model; templates are lenses, never copies.
Interest - Purpose - Means - Project - Action/Event; Person + scope;
Note/Knowledge attaches anywhere; AgentTask + approval + evidence;
Values/Perspectives first-class; raw-desire layer private, translation
outputs separate. Relationships typed, first-class, with provenance
(fact/pattern/hypothesis), revision, scope. Domain labels are skins.
AI suggestions dashed until user confirms; unconfirmed proposals are
excluded from authoritative counts and ordinary sharing until
confirmed, but clearly labeled AI proposals may appear in a dedicated
discovery/review digest or proposal queue. Such visibility does not
imply confirmation or authorization to share; users accept, revise,
defer, or reject proposals (consistent with Sections 2.5 and 3).
Purpose-bearing records — captured experiences, goals, projects,
and events (incl. practice) — carry a mandatory purpose slot;
individual/proposed actions inherit parent purpose context with no
independent Dimension A slot; interest-frame/standalone-activity
slot scope is open (Q19)
(initialized? / value if initialized: Unknown / Deferred,
Intentionally Unspecified, or User-Confirmed Purpose /
prompt-eligible?; Section 3), while each individual relationship
carries its own Relationship Confirmation State (AI-Proposed,
User-Accepted, User-Rejected, or Deferred) and each purpose
version its Dimension C lifecycle state. Superseded appears only
as version disposition (Current vs Superseded) in history views;
superseded versions are excluded from active counts, queues, and
recommendations. Current means latest-in-lineage only: Current
Rejected/Archived (and AI-Proposed/Deferred) purpose versions are
likewise excluded from authoritative counts and recommendations
as accepted/confirmed, appearing only in history/decided or
labeled proposal views per Dimension C state. Required example: experience
captured with purpose slot uninitialized + AI-Proposed connection
-> same version User-Accepted (no successor for as-is decisions,
R3), experience slot remaining uninitialized until an item-level
user act establishes a Dimension A value, multiple independent
proposals coexisting. Projects/events always have the mandatory purpose slot; it may be
uninitialized (empty field, not prompt-eligible). When initialized
to Unknown / Deferred they additionally carry clarification
prompt/defer history. Experiences captured for later discovery
carry an uninitialized slot (or established Unknown / Deferred if
the user so chose) without a clarification obligation; capture
never silently initializes Unknown / Deferred (R1). Dimension C
confirmation confirms a purpose statement/version only and never
updates linked items' Dimension A (R2); recommendation eligibility
is per item and requires Current disposition + eligible Dimension
C state + active item-purpose link, weighted by the item's
Dimension A (R4); Explicitly Confirmed versions cannot be
directly rejected — archive, revise, or unlink instead (R5).
Confirmation scope (R6): item-level confirmation changes only that
item's Dimension A; statement/version confirmation changes only
Dimension C; both in one gesture only when intent explicitly
covers both scopes. User-authored undecided purpose wording is a
pre-version draft (no Dimension C state, no disposition, not
Deferred unless explicitly deferred, no recommendation influence)
until an explicit lifecycle decision promotes it to a version
(R7); revising wording alone never implies provisional adoption
(R8). A pending successor (AI-Proposed Purpose or Deferred)
replacing a confirmed purpose closes and preserves the confirmed
period, returns the item's Dimension A to initialized
Unknown / Deferred, ends the active link to the predecessor as
historical, leaves the successor link pending, and is not
recommendation-eligible (R9). Shared purpose versions (v0.1.15
R9): revision scope is recorded with every successor — item-
specific revisions fork a new lineage and leave the shared
predecessor Current and other items untouched; shared statement
revisions supersede the predecessor for all linked items, end
every active link to it as historical, close/preserve each
item-confirmed period with Dimension A returning to initialized
Unknown / Deferred, and leave successor links pending until
established per item; ambiguous scope stays a draft. No record
may show an active User-Confirmed Purpose tied to a Superseded
version: such confirmations display only as closed historical
periods. Dimension A Unknown / Deferred records carry a deferral
posture facet (open unknown vs explicitly postponed, with
postponement provenance and optional user-chosen resurface
point/condition); prompt eligibility derives from value + item
type + posture + resurface due, and postponed items are excluded
from prompt/discovery resurfacing until due or reopened.

Provisional adoption / learning records (v0.1.15.2; terminology clarified v0.1.15.3): if learning
stage is represented (open, Q25), it is a separate record type
linked to items, purposes, and methods — never a Dimension A
value, Dimension B state, or Dimension C lifecycle state, and
never merged into purpose confirmation. Values/intentions
maturation and learning/skill development display as distinct
dimensions: personally confirmed values show as strong personal
conviction; adopted external/AI-suggested values show labeled
provisionally adopted (conceptual) until explicit personal
confirmation — the formal label Dimension C Provisionally
Accepted is used only for purpose statements/versions, and
standalone values/knowledge/habits/methods are not automatically
Dimension C entities (representation open, Q27);
learning progression (encounter -> provisional adoption/trial ->
practice -> reflection -> adaptation/integration -> embodiment)
is non-linear, with pauses, repetitions, revisions, and
revisiting representable, and stage provenance distinguishing
practice evidence from the user's own declaration. Confirming a
purpose changes no learning stage; embodying a skill changes no
Dimension A/B/C state. Provisional states are labeled wherever
they influence recommendations, without inferior/defect framing.
Original expression is immutable; later
interpretations are separate provenance-labeled records. Purpose is
a first-class entity; applicable items have a mandatory purpose slot
(value may remain uninitialized) and support links to purpose
entities, while an explicit purpose relationship is not mandatory for
every item/action and its absence does not make the slot optional; Dimension C (Purpose Acceptance Lifecycle lifecycle states:
AI-Proposed Purpose / Deferred / Provisionally Accepted / Explicitly
Confirmed / Rejected / Archived; Revised = successor-creating event;
Dimension C Deferred distinct from Dimension B Deferred) is
separate from Dimension A and B;
Provisionally Accepted is never an Item Purpose State;
items link to purpose versions, preserving decision history across
revisions. Provisional purposes are labeled everywhere they
influence ranking or recommendations.

---

## 9. Roadmap and Phase 1 boundaries

Phase 0: this revision -> Gress review -> Ryoma decisions.
Phase 1 — Resume slice: Home resume + changed digest + approval-queue
  UI, manually prepared data. BOUNDARY: manual preparation may be
  considered; live Notion/GitHub/calendar/chat integrations are NOT
  automatically authorized. Approval-queue UI does NOT authorize
  approval execution or external writes. Each integration/execution
  needs separate explicit authorization. [Gress correction]
  Specification (v0.1.15) [DORA_PROPOSAL mechanics within the
  boundary above; who prepares the data, how often, and from which
  sources remain open, Q6]:

  Purpose: prove low-friction resumption — after time away, Ryoma
  can see where things stand, what changed, and what awaits his
  decision, from manually prepared data alone, without any live
  integration, automatic synchronization, or external write.

  Minimum manual data requirements. A Phase 1 dataset is a
  manually prepared, dated snapshot (preparer and preparation
  time recorded; source references are manually supplied labels/
  links, never fetched automatically). It contains:
  (a) Resume records — at least the items Ryoma designates as
  active for resumption (projects/events/interests/agent tasks).
  Each record MUST carry: stable title/identifier; item type;
  last known state/status in plain words; where it was left off
  (last action or evidence, with its date); the next smallest
  step, or explicitly "next step unknown"; blocker / waiting-on,
  or explicitly "none known"; and provenance (who prepared it,
  when, from what manually consulted source). Optional where
  known: purpose link with Dimension A/C state labels (Section 3
  rules apply unchanged; absence is shown as absent/uninitialized,
  never invented), horizon (short/medium/long), and related-item
  references. Unknown fields are displayed as unknown — never
  silently filled by AI inference; AI-drafted summaries are
  labeled as drafts until Ryoma accepts them.
  (b) Change records — each change since the last acknowledged
  review: what changed, when (or "date unknown"), source/
  provenance, and which resume record it affects. Changes are
  entered manually; nothing is detected automatically.
  (c) Approval items — each pending decision: what exact action
  is proposed, who/what prepared it, scope (what it would touch),
  evidence offered, reversibility/risk in plain words, expiry or
  staleness date if any, and the available decisions
  (approve / reject / defer / request changes).
  (d) Freshness: every record shows its preparation/last-updated
  date; data older than a Ryoma-chosen threshold (threshold open,
  Q6) is visibly marked stale rather than presented as current.

  Required behaviors.
  Resume (Home): shows, per active record, where it was left off,
  next smallest step, blocker/waiting-on, and freshness, ordered
  by a transparent, user-adjustable rule [DORA_PROPOSAL: blocked/
  awaiting-decision first, then most recently touched]. Opening a
  record shows its full manual context and provenance. Resume
  never executes the next step, sends anything, or writes
  externally; it only re-presents prepared context. An empty or
  all-stale dataset says so plainly instead of implying "nothing
  to do".
  Changed Digest: lists exactly the change records after the last
  review Ryoma acknowledged, grouped plainly (new / changed /
  blocked / completed / awaiting decision) with dates and
  provenance; acknowledging the digest records the acknowledgment
  point locally so acknowledged changes do not reappear as new,
  while unacknowledged changes persist across sessions and never
  silently disappear. Deferring a change keeps it listed as
  deferred, distinct from acknowledged. An empty digest states
  "no recorded changes since <acknowledgment point>" — a statement
  about the manual data, never a claim that nothing happened in
  the world. Explicitly postponed purpose items (Section 3) do
  not generate digest prompts before their resurface point.
  Approval Queue: lists approval items with the exact proposed
  action, scope, evidence, and reversibility before any decision
  control; Ryoma may approve, reject, defer (with optional
  resurface point), or request changes, and each decision is
  recorded with date and the exact item version decided on.
  Recording "approved" in Phase 1 executes NOTHING: the item is
  marked "approved — not executed; execution requires separate
  explicit authorization and an authorized path", and no
  integration, message, commit, push, deployment, or other
  external write occurs. Rejected/deferred items leave the active
  queue but remain in decision history; expired/stale items are
  marked as such and are not presented as decidable without
  refreshed preparation. Queue counts exclude decided, expired,
  and superseded items.

  Observable acceptance criteria (testable against a manually
  prepared fixture dataset; all must pass):
  1. Given a fixture with at least three resume records (one
     blocked, one awaiting decision, one plain), Home Resume
     displays for each: left-off point, next smallest step (or
     explicit unknown), blocker (or explicit none known), and
     preparation date — with no field invented beyond the fixture.
  2. Given change records before and after a recorded
     acknowledgment point, the Changed Digest lists exactly the
     after-point changes, grouped as specified; after Ryoma
     acknowledges, a reload shows the empty-digest statement with
     the new acknowledgment point, and deferred changes remain
     listed as deferred.
  3. Given an approval item, approving it records the decision
     (item version + date) and marks it approved-not-executed,
     and verifiably performs no external write, send, commit,
     push, or integration call; rejecting/deferring likewise only
     records the decision and preserves it in history.
  4. A record older than the chosen freshness threshold is visibly
     marked stale in Resume, Digest, and Queue alike; an expired
     approval item is not offered as decidable.
  5. Unknown/missing manual fields render as explicitly unknown;
     AI-drafted text, if any, is labeled draft; purpose states,
     where shown, follow Section 3 labels (uninitialized vs
     Unknown / Deferred vs Intentionally Unspecified vs
     User-Confirmed Purpose; provisional labeled).
  6. Resumption success, observed with Ryoma: from the Resume
     view alone he can state, for each active fixture item, where
     it was left off and what the next step or blocker is, without
     consulting the original sources; any item he cannot resume
     from the record counts as a data/behavior defect to fix, not
     user error.
  7. Equivalent core information and decision controls are
     available at desktop width and at ~390px phone width
     (equal product importance); no Phase 1 capability is
     exclusive to one form factor.
  Passing these criteria completes the Phase 1 DESIGN slice for
  Gress review and Ryoma decision; it authorizes no
  implementation, integration, or external write by itself.
Phase 2 — Shared Brain v0.1 + template system (select/switch/customize).
Phase 3 — Agent Workspace integrated with approval workflow when
  transport unblocks; translation/alignment assistance v1.
Phase 4 — People/sharing scopes; community area pilot (invitation-only).
Phase 5 — Resurface/purpose-continuity intelligence from real use.

Each phase gated: Gress review + Ryoma explicit approval. This
document authorizes no implementation.

---

## 10. Open questions

1. Template defaults: which templates pinned initially? (Proposal:
   Home, Interests, Projects, People, Agents; user changes anytime.)
2. Community sharing: identity model, moderation, anonymity, template
   versioning/quality signals?
3. Social-value translation: how explicit should AI be in proposing
   social forms? Opt-in per interest, or always offered?
4. Purpose-continuity cadence: horizon prompts frequency before noise?
5. Interest identity merge/split rules; who confirms?
6. Phase 1 manual data preparation: who prepares, how often, from
   which sources — without live integration authorization?
7. Values panel: user-authored only, or AI-drafted from stated facts
   with confirmation?
8. Naming/language: English template names + Japanese UI labels?
9. First E2E proof task for handoff envelope?
10. Community learning consent: recommendation-generation reuse vs
    model training (separate explicit consent required for training);
    opt-out granularity for each?
11. Deferred discovery: purpose-prompt timing for projects/events —
    at creation, next review, or only on resurface? How often may an
    open-unknown prompt recur before it becomes noise? (Explicitly
    postponed items are settled behaviorally in v0.1.15: no prompt
    until the user-chosen resurface point or reopening; cadence for
    open unknown remains open.)
12. Retrospective discovery cadence: how often should AI revisit
    captured experiences, and how are proposals batched/digested?
13. Reflection timing: what signals make intention-reconfirmation
    useful vs disruptive (time since adoption, repeated action,
    conflict, milestone, user energy/context)? Cadence and
    interruption budget?
14. Long-provisional purposes: decay, gentle resurface, or leave
    indefinitely? When does provisional become stale?
15. Conflicting purposes: optimization objective and trade-off
    presentation; who sets weights?
16. Purpose revision: history display, propagation approval,
    archived purpose visibility?
17. Item Purpose State initialization: adopt alternative A
    (mandatory slot + initialized flag), B (auto-initialize
    Unknown / Deferred), or C (Uninitialized as fourth value)?
    (Section 3; DORA_PROPOSAL recommends A; Ryoma decision.)
18. Preservation: how are original experience records displayed
    alongside later interpretations so the original stays primary?
19. Dimension A applicability scope: are interest frames and/or
    standalone planned activities purpose-bearing slot holders, or
    linkable context only until promoted to goal/project/event?
    (Section 3 R1 working rule treats them as context only;
    DORA_PROPOSAL, Ryoma decision.)
20. When a User-Confirmed item becomes Intentionally Unspecified,
    should the formerly linked purpose version also be offered for
    Archiving, or simply unlinked with history preserved?
    (Mechanics DORA_PROPOSAL; no silent archiving meanwhile.)
21. Erroneous confirmation correction: if the user states an
    Explicitly Confirmed purpose (or an item-level confirmation)
    was erroneous, what audited correction process applies, given
    direct rejection of a confirmed purpose is not permitted (R5)?
    (DORA_PROPOSAL mechanics pending; no silent rewrite meanwhile.)
22. Recommendation weighting when a purpose statement is
    Explicitly Confirmed and actively linked but the item's own
    Dimension A is not User-Confirmed Purpose: reduced/labeled
    (current DORA_PROPOSAL, R4), or another weight?
23. Undecided purpose drafts (R7): where are drafts surfaced for
    later decision, how long are they retained, and should AI ever
    resurface an old draft — without treating it as Deferred or
    attaching the question to execution? (Mechanics DORA_PROPOSAL;
    no silent expiry or promotion meanwhile.)
24. Explicit deferral defaults (v0.1.15): when Ryoma postpones a
    purpose question without choosing a resurface point, should
    one-tap resurface choices be offered (e.g. next weekly digest,
    a date, a milestone), and is there any default resurface at
    all — or, as currently proposed, no recurring prompt until
    reopened/user-opened review? (Mechanics DORA_PROPOSAL; no
    default assumed meanwhile.)

25. Learning/embodiment representation (v0.1.15.2): should
    learning stage (encounter -> provisional adoption/trial ->
    practice -> reflection -> adaptation/integration ->
    embodiment) be represented in product surfaces in the
    current design scope, or kept as a separate future model?
    If represented: stage names (is "Embodied" the right word?),
    which item types carry it (knowledge, skills, habits,
    methods, ways of thinking), and where it is visible?
    (Principles USER_CONFIRMED; representation DORA_PROPOSAL,
    Ryoma decision.)
26. Learning evidence and declaration (v0.1.15.2): what practice
    evidence may AI show or use to propose adaptation/embodiment,
    without new integrations; may AI propose "embodied" at all,
    or only the user declare it; and what pause/resurface
    defaults apply to paused learning — without nagging or
    attaching reflection to execution? (Mechanics
    DORA_PROPOSAL; Ryoma decision.)
27. Standalone provisional adoption representation (v0.1.15.3):
    how should provisional adoption and personal confirmation of
    standalone values, knowledge, habits, and methods — not
    represented as purpose statements/versions — be represented
    and surfaced, independently of the formal Dimension C
    purpose lifecycle? Options to evaluate include a separate
    record type, labels within existing value/learning records,
    or no formal representation (conceptual principle only).
    Until decided, such items must not be silently assigned
    Dimension C states or purpose recommendation weighting.
    (Principles USER_CONFIRMED; representation DORA_PROPOSAL,
    Ryoma decision.)

Design constraints (not contradictions):
- Invitation-only pilot and community learning coexist: community
  circulation begins inside the invited pilot scope.
- Private-by-default data and explicitly authorized sharing coexist:
  sharing is per-item permissioned (Section 7).
- 390px validation does not make mobile the primary platform:
  desktop and mobile retain equal product importance (Section 6).

Genuine unresolved decisions needing Ryoma input:
- Dimension A scope for interest frames / standalone activities (Q19).
- Initialization alternative A/B/C (Q17) — R1 captured-experience
  rule is written under working alternative A and must be revisited
  if B is chosen.
- Archive offer on becoming Intentionally Unspecified (Q20):
  when a User-Confirmed item becomes Intentionally Unspecified,
  should the formerly linked purpose version also be offered for
  Archiving, or simply unlinked with history preserved?
  (Mechanics DORA_PROPOSAL; no silent archiving meanwhile.)
- Erroneous-confirmation correction process (Q21) and
  statement-confirmed/item-unconfirmed recommendation weight (Q22).
- Undecided-draft surfacing/retention (Q23) and explicit-deferral
  resurface defaults (Q24); Phase 1 manual-data preparation
  ownership/cadence/sources and freshness threshold (Q6).
- Learning/embodiment representation scope, stage names, item
  types, and visibility (Q25), and learning evidence/declaration
  and pause/resurface defaults (Q26) (v0.1.15.2; principles
  USER_CONFIRMED, representation/mechanics DORA_PROPOSAL).
- Standalone provisional adoption representation (Q27,
  v0.1.15.3): representation/surfacing of provisional adoption
  and personal confirmation for standalone values, knowledge,
  habits, and methods, independently of the formal Dimension C
  purpose lifecycle.
- Community pilot scope and growth beyond invitation-only.
- Private-desire vs community-example boundary defaults.
- Design effort split between desktop and mobile in practice.

---

## 11. Change summary (historical + current)

HISTORICAL NOTE: the v0.1.7 two-dimension description immediately
below is historical change-log material only, NOT current
specification. The current specification is the three-dimension
model (A Item Purpose State, B Relationship Confirmation State,
C Purpose Acceptance Lifecycle) plus Superseded version disposition,
as defined in Sections 0, 2, 3, and 8. Historical descriptions must
not be read as current requirements.

- Two independent state dimensions defined and used consistently
  (summary, provenance table, Sections 2, 3, 8, examples):
  A. Item Purpose State — Unknown / Deferred, Intentionally
     Unspecified, User-Confirmed Purpose.
  B. Relationship Confirmation State — AI-Proposed, User-Accepted,
     User-Rejected, Deferred (separate names, never purpose-state
     numbers), with defined transitions and multiple independent
     proposals coexisting for one item.
- Required example used throughout: experience captured with Item
  Purpose State Unknown / Deferred; AI-Proposed connection to an
  interest; user accepts -> relationship User-Accepted; experience
  remains Unknown / Deferred unless user separately confirms its
  own purpose. Relationship proposal/acceptance never silently
  changes Item Purpose State, original expression, or provenance.
- Ambiguous numbered labels for relationship status removed
  everywhere; no label is reused across the two dimensions.
- All earlier accepted requirements remain intact: selectable/
  switchable/customizable templates with examples; purpose
  continuity and Deferred Purpose Discovery; optional non-linear
  social translation; values fact/pattern/hypothesis layers;
  community permission model incl. recommendation-vs-training
  consent; equal desktop/mobile importance; proposal visibility
  rules; provenance default rule; Phase 1 boundaries.

Remaining ambiguity (explicit, not silently resolved):
- Whether accepting a relationship should ever prompt confirming
  the item's own purpose, and when (open question).
- Discovery/review digest cadence/batching and queue location.
- Data-model encoding of the dimensions is an implementation
  question, undecided here.

Change summary — Gress v0.1.8 decisions integrated (this revision):
- Purpose mandatory/fundamental entity + relationship; optimize
  recommendations/prioritization toward purpose; unknown
  distinguished, never invented; mandatory slot/state reconciled
  with Unknown / Deferred and Intentionally Unspecified.
- Purpose Acceptance Lifecycle added as third distinct dimension:
  AI-Proposed / Provisionally Accepted / Explicitly Confirmed /
  Revised / Rejected / Archived. (Historical v0.1.8 wording placed
  Provisionally Accepted in Item Purpose State; superseded by
  v0.1.9 Dimension C-only placement.) Adoption never equals permanent
  commitment or User-Confirmed; relationship acceptance unchanged.
- Reflection timing model + execution/reflection separation:
  AI-initiated reconfirmation at appropriate independent moments,
  batched in digest/review, never interrupting execution or
  consuming action energy.
- Provisional influence (reduced, labeled weight), purpose-conflict
  trade-offs, versioned revision propagation with history preserved.
- Open questions 13-16 added (timing signals, long-provisional,
  conflicts, revision history). (Historical v0.1.8 provenance
  wording; superseded by v0.1.10 R3 USER_CONFIRMED reclassification.)

Change log v0.1.9 vs v0.1.8: R1 three dimensions defined with
responsibility/scope/states/transitions/combination table;
Provisionally Accepted removed from Item Purpose State, exists only
in Dimension C. R2 proposal revision disposition Superseded with
example. R3 Project/Event initial state: empty field distinct from
established Unknown/Deferred; prompt eligibility by state. R4
purpose wording consistent (system mandatory, slot/state explicit,
relationship may be unknown/absent, hypotheses not authoritative,
play/rest). R5 provenance labels established taxonomy only;
CONFIRMED replaced by GRESS_PROPOSAL where Ryoma decision pending;
USER_CONFIRMED only direct/traceable.

Change log v0.1.10 vs v0.1.9: R1 initialization facets
(initialized?/value/prompt-eligible) with alternatives A/B/C,
A recommended provisionally, Ryoma decision pending; empty field
neither Unknown / Deferred nor Intentionally Unspecified, never
prompt-eligible. R2 Superseded normalized as separate
version/history disposition only, consistent in definitions,
transitions, provenance, examples, Section 8; superseded versions
inactive/non-actionable/excluded from recommendations. R3
Ryoma-confirmed principles reclassified USER_CONFIRMED (purpose
mandatory/fundamental; provisional adoption; later reconfirmation;
AI independent moment; no action-energy); mechanics remain
DORA_PROPOSAL/ASSUMPTION. R4 complete Purpose A->B Dimension C
example; Revised = successor-creating event, Superseded =
predecessor disposition. R5 consistency pass summary/provenance/
Sections 2,3,8/examples/changelog; obsolete state lists removed.

Change log v0.1.11 vs v0.1.10: R1 Dimension C Deferred added as
lifecycle state, distinct from Dimension B Deferred, transitions to
Provisionally Accepted / Explicitly Confirmed / Rejected / Archived
(and Revised successor); deferral neither rejection nor acceptance.
R2 "Resting states" replaced by "Lifecycle states" throughout.
R3 mandatory purpose slot vs uninitialized value terminology
consistent; prompt eligibility by initialization facets; no implication
every item already has initialized value. R4 Purpose first-class
entity; mandatory slot + supported links; explicit relationship not
mandatory; absent relationship does not make slot optional. R5 complete
explicitly-confirmed Purpose A revised to B example (A frozen
Explicitly Confirmed + Superseded, B initial C by user expression,
Dimension A effect, history preserved, recommendations current only).
R6 Section 11 two-dimension model explicitly historical; current spec
three-dimension throughout. R7 Dimension A/C coordination defined
without merging responsibilities. Initialization alternatives A/B/C
remain unresolved; A retained only as DORA_PROPOSAL provisional working
proposal, NOT USER_CONFIRMED, Ryoma decision pending.

Change log v0.1.12 vs v0.1.11: R1 Dimension A applicability scope
defined (captured experiences/goals/projects/events incl. practice
carry mandatory slot; individual/proposed actions inherit parent
context, no independent slot; notes/people/templates/agent tasks
no slot; interest-frame/standalone-activity scope open Q19, not
silently decided; no invented values). R2 complete Dimension A
transition table incl. uninitialized establishment, no return to
uninitialized, and User-Confirmed Purpose -> Intentionally
Unspecified as explicit user revision with closed confirmed period,
frozen linked version, prompt eligibility ending, later new purpose
permitted without erasing history. R3 direct explicit confirmation
in Dimension C defined (AI-Proposed Purpose/Deferred -> Explicitly
Confirmed on explicit confirmation, no forced provisional stage;
adoption alone = Provisionally Accepted; same from Deferred).
R4 Current defined as latest-in-lineage only, not actionable;
Current Rejected/Archived consequences for queues/counts/
recommendations/history/successor defined; no third disposition.
R5 generalized successor initial-C rule for all predecessor states
by user expression/authorship; predecessor Superseded immediately
on successor creation, C frozen, never reactivated. Consistency
review A-E performed: three-dimension separation, initialization
facets, history/provenance, recommendation behavior by state, and
cross-document summary/provenance/Sections 2,3,8,10,11/examples
aligned; eight end-to-end examples E1-E8 added; historical
two-dimension description remains historical only.

Change log v0.1.13 vs v0.1.12: R1 captured-experience
initialization resolved — capture creates the mandatory slot
uninitialized (no Dimension A value, not prompt-eligible); capture,
AI proposals, Dimension B decisions, and Dimension C decisions
never initialize Dimension A; initialization only by an item-level
user act naming the value (establish Unknown / Deferred, choose
Intentionally Unspecified, confirm this item's purpose, or accept
an explicit classification stating the value); required example,
Sections 2.2/2.6/3/8, combination examples, and E8 updated; no
implicit user decision introduced. R2 purpose-version confirmation
separated from item-purpose confirmation — Dimension C Explicitly
Confirmed confirms the statement/version only; Dimension A
User-Confirmed Purpose requires separate item-level confirmation
plus an active item-purpose link, per item, however many items
link to the version; multi-item examples added (combination
example 10, E9). R3 Dimension B successor rules aligned —
accept/defer/reject/leave-AI-Proposed as-is decide on the same
version with disposition Current and no successor; only revising
terms creates a successor (predecessor Superseded, frozen);
Deferred successor defined as Current + Dimension B Deferred, not
acceptance and not an active link; user-authored/accepted
successor defined; instructing an AI revision is not acceptance;
E10 added. R4 recommendation eligibility defined per item —
requires Current disposition + eligible Dimension C state
(Provisionally Accepted or Explicitly Confirmed) + active
item-purpose link together, weighted by the item's Dimension A
(full only with item-level User-Confirmed Purpose); absent/
proposed/deferred/rejected/ended links are ineligible even for
Current + Explicitly Confirmed versions; unlinking one item
changes neither the version nor other items; E5 updated. R5
Dimension C edge cases defined — Explicitly Confirmed cannot
transition directly to Rejected or Deferred (archive, revise to
successor, or unlink at item level instead; erroneous
confirmation is an audited correction, Q21); Rejected/Archived
terminal per version with successor-only change, predecessor
Superseded frozen on successor creation, never reactivated;
successor creation specified for each allowed decision.
Consistency check: A/B/C independence preserved (Provisionally
Accepted only in C; B/C Deferred distinct; Superseded disposition
only; B acceptance changes neither A nor C; C confirmation changes
no item's A); initialization/transitions, version lineage/
disposition, recommendation eligibility, and examples E1-E10
aligned across summary, provenance, Sections 2, 3, and 8;
historical change-log descriptions remain historical. New
mechanics are DORA_PROPOSAL; no proposal upgraded to
USER_CONFIRMED; unresolved decisions listed in Section 10
(Q17, Q19-Q22 and earlier).

Change log v0.1.14 vs v0.1.13: R6 Dimension C confirmation scope
corrected — C belongs to the purpose statement/version, not an
item; item-level confirmation alone changes only that item's
Dimension A and never implicitly sets C Explicitly Confirmed;
statement confirmation alone changes only C and confirms no linked
item; one gesture records both only when expressed intent
explicitly covers both scopes, separately recorded (summary,
provenance, Sections 2.3, 3, 8, combination/revision examples,
E4/E6/E11). R7 user-authored undecided purpose draft defined as a
pre-version draft with no Dimension C state and no
Current/Superseded disposition; Deferred only on explicit user
deferral; workflow constraint stated — a draft becomes a purpose
version only by explicit lifecycle decision (adopt provisionally,
confirm statement, explicitly defer, or discard); AI-reformulated
undecided successors remain AI-Proposed Purpose versions (summary,
provenance, Section 3 Dimension C/successor rules, Section 8, E7,
E12). R8 revision separated from provisional adoption — revising
wording alone expresses no lifecycle decision for any predecessor
state; successor C follows actual expressed decision; undecided
user revision stays a draft and supersedes nothing until promoted
(Section 3 generalized successor rule, revision examples, E3, E13).
R9 Dimension A with pending successor defined — confirmed A
replaced by AI-Proposed/Deferred successor B: A-version Superseded
frozen Explicitly Confirmed, confirmed period closed and
preserved, Dimension A returns to initialized Unknown / Deferred
represented as purpose under revision, active link to A ends
historical, link to B pending not active, neither version
recommendation-eligible for the item, later outcomes by actual
decision, no automatic restoration; draft branch contrasted
(Section 3 R9 block, Section 8, E14). R1-R5 preserved without
regression; Q17/Q19/Q21/Q22 remain unresolved Ryoma decisions,
Q23 (draft surfacing/retention) added as open mechanics; no label
upgraded to USER_CONFIRMED.

Change log v0.1.15 vs v0.1.14: (1) R9 shared purpose versions —
revision scope made explicit: item-specific revision forks a new
lineage for the initiating item only (shared predecessor stays
Current; other items' Dimension A, links, and eligibility
unchanged); shared statement revision supersedes the predecessor
for all linked items (every active link ends historical, no item
keeps an apparently active User-Confirmed Purpose tied to the
Superseded version — confirmed periods close/preserve and
Dimension A returns to initialized Unknown / Deferred, successor
links pending until established per item, eligibility re-judged
per item under R4); ambiguous scope stays a draft and supersedes
nothing; E15 two-item example with both branches (summary,
provenance, Section 3, Section 8). (2) Dimension A Unknown /
Deferred deferral posture — open unknown vs explicitly postponed
recorded as a separate facet of the same A value; explicit
postponement suspends prompt eligibility and discovery resurfacing
until the user-chosen resurface point/condition or reopening, then
one gentle digest/review resurfacing; dismissal and inactivity
never imply postponement; postponed is not Intentionally
Unspecified; prompts stay non-blocking and separate from execution;
E16 example; Q11 narrowed, Q24 added (summary, provenance,
Sections 2.3, 3, 8, 10). (3) Phase 1 Resume slice specified —
minimum manually prepared data (resume/change/approval records,
provenance, freshness, unknowns explicit), required Resume,
Changed Digest, and Approval Queue behaviors (decisions recorded,
never executed; no automatic integrations or external writes),
and seven observable acceptance criteria including a resumption
test with Ryoma (summary, provenance, Sections 2.1, 2.5, 9).
R6/R7/R8 and R1-R5 preserved without regression; Q17, Q19, Q20,
Q21, Q22, Q23 remain explicit Ryoma decisions, Q6/Q11/Q24 open
mechanics; no DORA_PROPOSAL or ASSUMPTION upgraded to
USER_CONFIRMED.

Change log v0.1.15.1 vs v0.1.15 (minimal correction only): Q20
(archive offer when a User-Confirmed item becomes Intentionally
Unspecified, Section 10 item 20) added to the "Genuine unresolved
decisions needing Ryoma input" list and to the v0.1.15
remaining-open-questions summary above, where it was missing.
Q20 remains an unresolved Ryoma decision (mechanics
DORA_PROPOSAL; no silent archiving meanwhile); no prior explicit
decision resolving it is cited in this document. Consistency check
of all open-question references performed: Section 10 items 1-24
are the canonical list; Q17, Q19, Q20, Q21, Q22, Q23 are the
explicit Ryoma decisions carried in the genuine-unresolved list
and change summary, with Q6/Q11/Q24 as open mechanics; in-text
references (Q6, Q11, Q17, Q19, Q21, Q22, Q24) point to their
Section 10 items, and Q20/Q23 are defined in Section 10 and the
genuine-unresolved list. Historical change-log entries (v0.1.13
"Q17, Q19-Q22", v0.1.14 list) are historical records of those
revisions and are not current remaining-decision summaries. No
substantive R9, deferral-posture, or Phase 1 design changed; no
proposal upgraded to USER_CONFIRMED.

Change log v0.1.15.2 vs v0.1.15.1: provisional adoption, personal
conviction, learning, practice, and embodiment principles
incorporated (summary, provenance table, Sections 3, 4, 8, 10,
11, example E17). Personally confirmed values/intentions are
evidence of strong personal conviction; adopted external or
AI-suggested values remain Provisionally Accepted until explicit
personal confirmation, with no silent promotion by time, repeated
use, practice success, or popularity. Provisional adoption is a
constructive exploration stage (essence and personal relevance),
not inferior/invalid/merely uncertain and not permanent
commitment, extending to knowledge, skills, habits, methods, and
ways of thinking. Two distinct models defined and kept separate:
values/intentions maturation (external encounter or provisional
adoption -> personal examination -> explicit personal conviction)
and learning/skill development (encounter -> provisional
adoption/trial -> practice in real situations -> reflection on
results and limitations -> adaptation and personal integration ->
embodiment as flexible, independent capability). Learning
progression is illustrative and non-linear (repetition, pauses,
revisions, method changes, revisiting earlier stages). Confirming
a purpose does not imply mastering its means; mastering/embodying
a skill does not imply endorsing associated values; learning
stage is not a Dimension A value, Dimension B state, or Dimension
C lifecycle state, and no A/B/C state changes automatically from
practice outcomes, nor any learning stage from purpose
confirmation. AI supports discovery, practice opportunities,
reflection, and adaptation without attaching reflection questions
to execution actions or consuming action energy; embodiment and
personal conviction remain the user's declarations. Q20
correction and R1-R9 preserved without regression; Q20 remains
explicitly unresolved with no silent archiving; Q17, Q19, Q20,
Q21, Q22, Q23 remain explicit Ryoma decisions, Q6/Q11/Q24 open
mechanics, and new Q25/Q26 (learning representation scope;
learning evidence/declaration and pause defaults) added as Ryoma
decisions with mechanics DORA_PROPOSAL. No DORA_PROPOSAL or
ASSUMPTION upgraded to USER_CONFIRMED; only the principles stated
in the v0.1.15.2 task are labeled USER_CONFIRMED.

Change log v0.1.15.3 vs v0.1.15.2 (minor clarification only):
general "provisional adoption" concept distinguished from formal
"Dimension C Provisionally Accepted" lifecycle state for purpose
statements/versions only (summary, provenance table, Sections 3,
4, 8); standalone adopted values, knowledge, skills, habits, and
methods do not automatically become Dimension C entities or
receive Dimension C states; personal conviction and embodied
capability remain distinct user-declared outcomes; values/
intentions maturation vs learning/skill development distinction
preserved. Q27 added (standalone provisional adoption
representation, independent of the formal purpose lifecycle) to
Section 10 and the genuine-unresolved list. Q20 remains
explicitly unresolved with no silent archiving; Q25 and Q26
intact; R1-R9 preserved without regression; no DORA_PROPOSAL or
ASSUMPTION upgraded to USER_CONFIRMED.

Status: REVISED — ready for Gress independent review and Ryoma
decision; NOT accepted and NOT implementation-ready.
Documentation only: no code, Notion edits, deployment,
integrations, merging, or main-branch changes; this revision is
published only as a documentation file on the designated review
branch. Implementation NOT authorized; Ryoma retains all
implementation decisions.
