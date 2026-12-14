# AB-G-1214-29 — Life-Engine Public History Remediation Investigation & Plan

Status: INVESTIGATION COMPLETE / DESIGN-ONLY / EXECUTION NOT AUTHORIZED
Repository: rYomaT/Life-Engine (public, id 1475242194, default branch main)
Exposed email addresses are NOT reproduced; classification only (personal vs GitHub noreply).

## 1. Scope, date, method
- Investigated 2026-12-14 (America/Dawson_Creek) via GitHub connector read tools (`search_repositories`, `list_commits` perPage=100, `list_pull_requests`) and public repo page fetch.
- Read-tool catalogue has no list_branches/list_tags/get_commit; branch enumeration therefore limited (see §4).
- No writes, config changes, pushes, visibility changes, or Support requests performed. Only this local package file was written.

## 2. All public refs verified
| Ref | Head | Notes |
|---|---|---|
| `main` (default) | 4b84842954bddd79fb8ae55f502a8ba4c64e5169 | 2 commits |
| `review/phase-2a-source-2026-12-06` | d1cbb2382a2c426fc9b91a7843f8f7d3bb64cadd | 20 commits incl. main's 2 |
| Tags | 0 | public page: Tags 0, Releases 0 |
| Pull requests | 0 (all states, list_pull_requests returned []) | |
| Forks | 0 | search_repositories forks_count 0; public page Forks 0 |
Candidate branch names step-1/step-2/step-1-foundation/step-2-approval-store returned no commits (not found via list_commits).

## 3. Commits with personal-identifying metadata
Unique commits checked: 20. With personal email in BOTH author and committer: 20/20. Noreply: 0. Author/committer name: rYomaT in all.
Main affected: YES (2/2). Review branch affected: YES (20/20).

| SHA | Author date (UTC) | Reachable from | Author email class | Committer email class | Message |
|---|---|---|---|---|---|
| `d1cbb2382a2c426fc9b91a7843f8f7d3bb64cadd` | 2026-12-14T10:19:48Z | review | personal | personal | docs: Manual MVP Draft v0.8.1 proposal package (report only) |
| `aad448a29fb2ba22aee36bf3a62e6e88e4c88c11` | 2026-12-13T19:18:49Z | review | personal | personal | docs: add Agent Bridge Rev3 Dora review report |
| `3121112c4b9a7e4dad8095864689d66ba4104d71` | 2026-12-13T02:36:44Z | review | personal | personal | docs: add Life Engine intro/import/Prog Life reports for Gress |
| `faa1cfab2cbb70eb63311053148a4eb6e06fe5b6` | 2026-12-06T08:28:35Z | review | personal | personal | docs: add Time L∞per feedback and analytics design |
| `cb8a5c927b7b70d342e53afadc0cf616c44ea56f` | 2026-12-06T06:29:26Z | review | personal | personal | docs: add Life Engine View & UX Design Discovery v0.1.15.3 |
| `b428063886a51f3bf2d071661d957bdc611fd331` | 2026-12-06T06:25:59Z | review | personal | personal | docs: add Life Engine View & UX Design Discovery v0.1.15.2 |
| `98cc7c1827fcbd09a08eebe4a824e900556c35d5` | 2026-12-06T06:14:45Z | review | personal | personal | docs: add Life Engine View & UX Design Discovery v0.1.15.1 |
| `89027e4fe2a444be059ad6d124d4bfaf5e265ac8` | 2026-12-06T06:10:06Z | review | personal | personal | docs: add Life Engine View & UX Design Discovery v0.1.15 |
| `a094bbd4e0492713879e8e8c8b0919605a4dceb4` | 2026-12-06T05:53:25Z | review | personal | personal | Life Engine View & UX Design Discovery v0.1.14 for Gress review |
| `c3979fa787a5bbbb972a548b58abc52719dac363` | 2026-12-06T04:07:59Z | review | personal | personal | Life Engine View & UX Design Discovery v0.1 proposal |
| `e9b0fc6ad518b0c8e8175d47671582e84c5415a5` | 2026-12-06T03:53:10Z | review | personal | personal | Phase 2A Step 2 correction 8 for Gress review |
| `0ba3207ef28101e68fba22ff064822bff74e3278` | 2026-12-06T03:47:23Z | review | personal | personal | Phase 2A Step 2 correction 7 for Gress review |
| `79012074e2047b7c2923e913a9d834d40c2d5246` | 2026-12-06T03:44:12Z | review | personal | personal | Phase 2A Step 2 correction 6 for Gress review |
| `8117afe287caa00b7e48689edafccfad21cec978` | 2026-12-06T03:40:10Z | review | personal | personal | Phase 2A Step 2 correction 5 for Gress review |
| `f495a286bb2420427693d56f9c1ba978684600db` | 2026-12-06T03:37:18Z | review | personal | personal | Phase 2A Step 2 correction 4 for Gress review |
| `63433f6f6eeec8b3602488090cbf8b5e15e11b17` | 2026-12-06T03:29:12Z | review | personal | personal | Phase 2A Step 2 corrections 2-3 for Gress review |
| `c7c7405fb82a00871a7d804e8ed744c9a9f90100` | 2026-12-06T03:15:02Z | review | personal | personal | Phase 2A Step 2 correction for Gress review |
| `78f11338a4d29394b921c5b62b3bc63d1de80f4f` | 2026-12-06T03:04:05Z | review | personal | personal | Phase 2A source for Gress review (Addendum v1.8 baseline) |
| `4b84842954bddd79fb8ae55f502a8ba4c64e5169` | 2026-12-03T14:33:48Z | main+review | personal | personal | Verify Gress GitHub connector write access |
| `38648e1ed193bbe0f71a809a66c16fc838ee0bc9` | 2026-12-03T14:25:44Z | main+review | personal | personal | Add README.md |

## 4. Uninvestigated scope and reasons
- Complete branch list: UNVERIFIED — no list_branches read tool; only main + review branch verified, 4 candidate names absent. Other branches, if any, not enumerated. Execution prerequisite: obtain authoritative ref list (GitHub UI/API with approved access) before any rewrite.
- Other refs (refs/pull/*, stash, notes): no PRs exist; other ref namespaces unverifiable with available read tools.
- File-content personal data: out of metadata scope; not scanned. Public-scope decision may require separate content audit.
- Collaborators list, Pages configuration, branch protection: not readable via available read tools; unverified. Pages: no evidence Life-Engine serves Pages (main root is README only); unverified.
- Whether address was scraped/cached externally: unknowable.

## 5. Recurrence prevention (proposal only, no config changed)
- Check identity: `git config user.name`, `git config user.email`, `git config --show-origin --get-regexp '^user\.'`; per-commit `git log -1 --format='%an <%ae> / %cn <%ce>'` (inspect locally, do not publish output).
- GitHub noreply: use account's `ID+login@users.noreply.github.com` form shown in GitHub Settings > Emails; enable "Keep my email addresses private" and "Block command line pushes that expose my email".
- Precedence: local repo config (.git/config) > global (~/.gitconfig) > system; environment GIT_AUTHOR_*/GIT_COMMITTER_* override config; connector/API pushes use account primary email unless noreply privacy settings apply — verify connector behavior before next push (current evidence: connector pushes carried personal email).
- Pre-push check: script/hook rejecting commits whose author/committer email is not noreply domain; check `git log origin/main..HEAD --format='%ae %ce'` before push; for connector push_files, verify resulting commit metadata immediately after first push.
- Impact of changing identity: future commits only; may affect commit-to-account attribution if noreply ID mismatched; no effect on existing history; collaborators/agents sharing account all affected.

## 6. Remediation options comparison
| Option | Removal from public state | SHA/URL/PR/tag impact | Pages | Fork/clone/cache limit | Collaborator impact | Recoverability | Cost/risk | Combination |
|---|---|---|---|---|---|---|---|---|
| A. Leave as-is | None; remains indefinitely | None | None | Exposure continues | None | n/a | Zero cost; conflicts 2026-12-14 decision if retroactive | With §5 prevention |
| B. Follow-up commit | None for history; future clean only | New SHA only | None | Originals remain | None | Full | Low; insufficient if removal required | A+§5 |
| C. Rewrite all public branches (filter-repo mailmap to noreply) + force-push | Removes from reachable history of rewritten branches; main AND review both remediable in one rewrite (shared root) | ALL 20 SHAs change; old SHA URLs orphaned; no PRs/tags to break (verified 0/0) | Rebuild if Pages enabled (unverified) | Clones/forks(0 verified)/caches/scrapers irrevocable; unreachable objects may persist on GitHub | Re-clone/reset; Gress/Dora references to old SHAs (aad448a2, 3121112c, d1cbb238 etc.) must update | Backup bundle/mirror before rewrite enables rollback (reintroduces exposure) | Medium; small repo (20 commits) makes rewrite cheap; main force-push needs protection check | C+F recommended combo |
| D. New clean history/branch migration | New history clean; old branch deletion does not purge objects | All SHAs change; links break | Reconfigure | Old objects may remain direct-SHA accessible | Re-clone; continuity loss | Old repo backup | Medium; loses provenance | D+F |
| E. Private repo | Stops future public access; history unchanged | URLs require auth | Pages behavior changes | Existing clones/caches remain | Access re-grant | Reversible visibility | Low-medium; contradicts public generic-material intent | E+C possible |
| F. GitHub Support sensitive-data removal | Purge cached/unreachable objects after C/D; discretionary | Old SHA URLs dead if purged | None | Cannot recall external copies | None | Irreversible purge | Low cost, timing/outcome unguaranteed | After C or D |
| G. Combination C+F+§5 | Best achievable: reachable history clean + purge request + prevention | As C | As C | External copies remain limit | As C | Backup until purge confirmed | Medium | Recommended if Ryoma approves remediation |

## 7. Residual data after rewrite
- Unreachable objects on GitHub: may remain until GC; direct-SHA URLs/cached diffs may resolve.
- PR refs: none exist (verified), so no PR residual expected.
- Forks: 0 verified; future forks before rewrite would retain.
- Existing clones/mirrors/archives/scraper datasets: cannot be recalled or verified.
- Support request conditions: after rewrite/deletion, request removal of sensitive personal data from cached views/unreachable commits, listing old SHAs (without republishing address in public channels); expect removal from GitHub caches if approved; no guarantee for external copies, timing, or approval.

## 8. Execution prerequisites & plan (NOT authorized)
1. Ryoma explicit decision: scope (whole repo incl. main), option, accept SHA changes.
2. Authoritative complete ref list (branches/tags/other refs) via approved method; freeze pushes during operation.
3. Target commit list: 20 SHAs in §3 plus any found in step 2.
4. Backup: mirror clone/bundle stored privately; verify restore.
5. Rewrite locally with git filter-repo mailmap author+committer to noreply; produce old→new SHA map for all 20.
6. Verify trees/content identical per mapped commit; metadata noreply-only; tests if any.
7. Force-push main and review branch (check branch protection first); update local/agent references and reports citing old SHAs.
8. Collaborators (Gress, Taiyo/Claude surfaces if applicable — unverified) re-clone/reset; no merge of old history back.
9. Pages/PR checks: confirm Pages source/status, PRs still 0.
10. Support purge request (F) with old SHA list.
11. Prevention §5 enabled before next ordinary push; verify first post-rewrite commit metadata.

## 9. Recovery & verification plan
- Rollback: restore from private backup bundle force-push (reintroduces exposure; only on Ryoma instruction).
- Verification: list_commits both branches, classify every author/committer email noreply; confirm heads = mapped new SHAs; file hashes unchanged (e.g. v0.8.1 package SHA-256 24b30157…); old SHA URL behavior recorded; search repo for old SHA references in docs.

## 10. Ryoma decisions required
1. Remediate at all, or accept retroactive exception (A/B)?
2. Scope: whole repo incl. main (recommended by evidence) vs review only?
3. Option C+F vs D/E alternatives; accept all-SHA change and broken old links?
4. Backup retention/deletion after verification?
5. Support purge request submission?
6. Identity/noreply settings changes (§5) and connector-push verification?
7. Timing/freeze window and collaborator notification?

## 11. Evidence
- search_repositories: id 1475242194, private=false, default_branch=main, forks_count=0, open_issues_count=0.
- Public page fetch 2026-12-14: Visibility Public, main head 4b848429…, Commits 2, Tags 0, Releases 0, Forks 0.
- list_commits main: 2 commits; review/phase-2a-source-2026-12-06: 20 commits (§3 SHAs/dates/messages).
- list_pull_requests state=all: [].
- Known SHAs d1cbb238, aad448a2, 3121112c, faa1cfab, cb8a5c92, 4b848429, 38648e1e all confirmed in §3 with personal author+committer classification.
- No changes made. INVESTIGATION COMPLETE / DESIGN-ONLY / EXECUTION NOT AUTHORIZED. Trial NOT AUTHORIZED.
