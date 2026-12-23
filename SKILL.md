---
name: swarm-it
description: "Use available Codex subagents in parallel, adapting to current host load, when the user directs you to 'swarm it' or invokes $swarm-it. Exclude questions about the phrase, quotations, and requests to avoid delegation."
---

# Swarm It

Apply the request to the task in the same message or, for a standalone follow-up, the active unfinished task. If there is no clear task, ask what to work on. Keep the original scope, permissions, and read-only limits. The shortcut applies only to this task.

## Size each wave on the current host

Identify ready, independent assignments. Include verification or review where it adds coverage. Avoid duplicating work to reach a count. Handle trivial or strictly sequential tasks directly.

1. Count active children and eligible **new** assignments. Bound new assignments by the user's remaining allowance and the runtime's free subagent slots. Use free slots as reported. For a total limit, subtract occupied slots, counting the main thread only if included. If the limit is unknown, pass only a small initial batch as NEW, then expand on successful launches while resources allow. Stop expanding on a limit signal. Never change persistent settings or start nested sessions.
2. Before dispatch and when refilling, run `node scripts/local-budget.cjs NEW ACTIVE` relative to this skill. Pass eligible new assignments first and active children second. Use `launch` as the number to add without subtracting active children again. Distinguish estimated memory pressure from OS reports. For `incremental`, missing Node or restricted measurements, use permitted native host metrics where available. Grow in small waves when uncertain. Defer expansion at critical pressure even if other metrics are missing. Never assume a fallback headcount.
3. Launch the resulting assignments back to back before waiting. If pressure rises, let existing work finish, hold new work back and continue lightweight tasks. Recheck as work completes or conditions change and refill up to the new budget. Never kill unrelated processes.

Give each child a concrete assignment, constraints, and a way to verify its answer. Keep writing assignments disjoint. Tell children to avoid further delegation and leave heavy local jobs to the main thread. Keep shared edits and integration in the main thread.

## Budget local work separately

Cloud reasoning does not require a CPU core per agent. For local builds, test suites, simulators and renders, recheck before launch. Use `local_cpu_workers` as a shared upper bound on additional CPU workers across the wave. Reduce it further for estimated job memory and any tighter container quotas. Use supported worker flags and avoid unbounded builds. Without the helper, estimate the budget from idle CPU and available memory while preserving interactive headroom. A zero or unmeasurable budget defers heavy work. If pressure persists, use smaller checks or report what remains unverified. Sampling guides scheduling and cannot enforce OS limits.

## Report actual work

After successful launches, briefly tell the user the actual number of subagents and their assignments. If delegation is unavailable or fails, disclose the limitation and complete what you can directly. Collect the results, resolve conflicting evidence, verify the combined outcome, and give one answer.
