# Rammeo Hunt (Personal Edition)

**A personal fork of [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX), tuned for one
authorized bug-bounty operator.** Rammeo Hunt is not a new product — it is ARTEX with a
thin overlay of safe defaults and a brand/policy layer, kept as a small diff so upstream
fixes can still be merged.

> **License — AGPL-3.0, retained.** ARTEX is licensed AGPL-3.0 and this fork stays
> AGPL-3.0. `LICENSE` and all upstream copyright and author attribution are kept intact.
> This file is the record of modifications required by AGPL §5(a). **Personal use only:**
> AGPL network/distribution obligations are not triggered by running this yourself, but
> they *are* triggered the moment it is distributed or offered to other people over a
> network — at which point the entire work (this overlay included) must be published under
> AGPL. Do not quietly turn this into a closed or hosted product; that is a license
> violation. If a sellable product is ever the goal, build it on the separate
> (MIT/your-choice) `rammeo-agent` engine instead, not on this fork.

## Why an overlay, not a rename

ARTEX is ~1,600 commits of Go + Next.js + Postgres, and the string `ARTEX` appears ~1,315
times (Go module path, `ARTEX_*` env vars, Docker/DB names, UI). A deep rename would:

- be almost entirely cosmetic for a tool only you run,
- risk breaking the build (module path, env-var contract, compose, DB name), and
- **destroy upgrade-ability** — you could never `git pull` upstream's security fixes
  without massive merge conflicts.

So the "image we desire" is expressed as **configuration + a few targeted patches +
surface branding**, tracked as a thin layer on top of upstream `main`.

## The operating posture (what makes it fit the rules)

Rammeo Hunt is for **your own authorized programs**. You are the accountable operator:
you set scope, you approve impact, you submit. The overlay enforces a conservative,
program-safe default so you get the speed edge without getting banned:

- **Scope is human-authored and locked.** You transcribe each program's published scope
  into ARTEX's scope rows (wildcards like `*.example.com` are supported). The scope/deny
  gate makes out-of-scope assets un-explorable. **TODO (overlay): enable the optional
  target gate by default** so off-scope destinations are refused, not just un-planned.
- **Program-safe rate by default.** `ARTEX_NOISE_PROFILE=quiet` (2 req/s/host, jitter,
  429/503 backoff) — the un-ban-able default. Raise to `balanced` only where a program
  explicitly tolerates it.
- **Honest identity.** `ARTEX_TARGET_USER_AGENT` carries your handle + contact so a
  program can see who is scanning. No deception of the target or the model.
- **Budgets on.** Task/intent token+turn caps so an autonomous run can't run away on your
  BYOK key.
- **Human gates kept, never automated away:** approve before impact; **submission to any
  bounty platform stays manual** (ARTEX has no auto-submit, and we keep it that way);
  nothing out-of-scope, no DoS, no credential-testing third parties, no scope
  auto-expansion.
- **Evidence + receipts** (recording proxy, request/response binding) make reports fast
  and credible — the legitimate speed advantage.

## Overlay roadmap

1. **Fork hygiene + this notice** — done (`RAMMEO-HUNT.md`, `.env.rammeo.example`). ✅
2. **Program-safe preset** — `.env.rammeo.example` with the defaults above. ✅
3. **Default the target gate on** — find its config flag; ship it enabled in the preset.
4. **Surface brand** — the UI title + startup banner say "Rammeo Hunt" (a minimal patch to
   the banner/web title only; env vars, module path and DB name stay `ARTEX_*`/`artex`
   for upgrade-ability).
5. **Bounty workflow preset** — a saved scope-row template + a "transcribe program scope"
   checklist, and a report template that matches common platform formats.
6. **Upstream-tracking** — keep this overlay as a handful of commits on a `rammeo` branch;
   periodically `git merge upstream/main`.

## Running it

See `INSTALL.md` (upstream). In short: PostgreSQL + Docker, `cp .env.example .env`, then
layer `.env.rammeo.example` over it, `docker compose up -d --build`, open the local UI, complete
`/setup` with the one-time token from the logs. Fill in your handle/contact, your BYOK
key, and — for each program — its exact published scope before running anything.
