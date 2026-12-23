**📋 Paste this into Codex for automatic setup**

```text
Review and install https://github.com/eonpaper123/swarm-it as a global Codex skill, add the "swarm it" trigger to my global AGENTS.md without overwriting existing rules, and verify the setup.
```

<p align="center">
  <img src="assets/swarm-it.svg" width="100%" alt="Swarm It — a squadron of pixel bees takes flight">
</p>

<p align="center">
  <b>English</b> · <a href="docs/README.zh-CN.md">简体中文</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.es.md">Español</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.bn.md">বাংলা</a> · <a href="docs/README.pt-BR.md">Português</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.ur.md">اردو</a> · <a href="docs/README.ru.md">Русский</a>
</p>

# Give your backlog a natural predator. 🐝

**Type `swarm it`. Two words. An entire airborne engineering department.**

One agent chases the bug. Another interrogates the tests. A third goes digging through the commit that *definitely couldn’t have caused this*. You get one answer, with evidence.

Swarm It is a [Codex skill](https://learn.chatgpt.com/docs/build-skills) that puts as many [native subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) to work as the job, your session and your computer can handle. It checks CPU and memory before each wave. More agents can burn through more tokens. The two words are the easy part.

## Try it on the bug that only happens on Fridays

```text
Checkout sometimes charges twice after a retry. Swarm it.
Read only. Trace the client, the API and the tests.
Give me the smallest reproducible case and the evidence for each claim.
```

Here’s one way that investigation could split up.

| Assignment | Question to settle |
| --- | --- |
| 🐝 Client | Does a timeout trigger a second submission? |
| 🐝 API | Does the retry reuse the original request ID? |
| 🐝 Tests | Can we reproduce a successful payment followed by a lost response? |
| 👑 Lead | Which explanation survives all three checks? |

Already halfway through a gnarly task? Just send **`swarm it`** as your next message. Fixing a typo? One bee can handle it.

## Install in one command

Use a local Codex session with subagents, Git and a current Node.js LTS for the load check. No npm install. No extra API key. No Fleet setup.

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

Start a fresh Codex chat and invoke the skill explicitly.

```text
$swarm-it Review my changes for correctness, accessibility and missing tests.
```

**Want the two-word shortcut to stick?** Add this line to your active `AGENTS.md` (usually `~/.codex/AGENTS.md` for all projects), then start a new chat.

```md
When I say "swarm it" as a command, use the swarm-it skill for the current task. Ignore quotes, negations and questions about the phrase.
```

## Full swarm. Still room for your laptop to breathe.

The lead counts useful assignments and available slots, then asks a tiny [local helper](scripts/local-budget.cjs) how much work to start. It checks again before sending reinforcements. No permanent setting changes or background service.

| Example with six ready tasks and six free slots | New subagents | Local CPU workers |
| --- | ---: | ---: |
| 8 logical CPUs, 75% idle, normal memory pressure | 6 | 4 |
| Same host, memory warning | 3 | 0 |
| Critical memory pressure | 0 | 0 |

These are **illustrative scheduling decisions**. For local jobs, the helper aims to leave 20% of total CPU capacity free. At a memory warning it halves the target, rounds up and defers heavy jobs. When measurements are missing, Codex can expand cautiously. These limits are advisory. Actual launches depend on your session, and parallel work can cost more or take longer.

## Pop the hood

From the cloned folder, run the same check Codex uses. The arguments are **eligible new assignments** and **already active children**. The helper only reports a budget.

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

The helper uses Node built-ins and local system readings. It makes no network requests. Codex keeps its usual permissions and data handling. Read the [skill](SKILL.md), inspect the [tests](tests/local-budget.test.cjs), or send a pull request with a case that made your machine sweat.

[MIT](LICENSE) · Independent community project. Unaffiliated with OpenAI.
