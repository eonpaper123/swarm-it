**📋 复制给 Codex，自动安装并配置**

```text
请检查 https://github.com/eonpaper123/swarm-it 并将其安装为 Codex 全局技能，保留全局 AGENTS.md 的原有规则，添加“swarm it”口令并验证生效。
```

<p align="center">
  <img src="../assets/swarm-it.svg" width="100%" alt="Swarm It 像素蜜蜂编队起飞">
</p>

<p align="center">
  <a href="../README.md">English</a> · <b>简体中文</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.es.md">Español</a> · <a href="README.ar.md">العربية</a> · <a href="README.fr.md">Français</a> · <a href="README.bn.md">বাংলা</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.ur.md">اردو</a> · <a href="README.ru.md">Русский</a>
</p>

# 待办清单的天敌来了！🐝

**敲下 `swarm it`。两个单词，空降一整个研发部。**

一只蜂追着 bug 跑，一只蜂拷问测试用例，还有一只已经翻出了那次「绝对跟我没关系」的提交。最后你收到一份结论，证据齐全。

Swarm It 是一个 [Codex 技能](https://learn.chatgpt.com/docs/build-skills)。只要任务能拆、会话有名额、电脑扛得住，它就尽量调动所有可用的[原生子代理](https://learn.chatgpt.com/docs/agent-configuration/subagents)。每轮出动前都会检查 CPU 和内存。口令只要两个词，多开的代理可都要消耗额度。

## 拿那个只在周五下班前出现的 bug 试试

```text
结账重试后，偶尔会扣两次钱。swarm it
只读排查客户端、API 和测试。
给出最小复现步骤，每条结论都要有证据。
```

比如，蜂群可以这样分工。

| 分工 | 要查清的问题 |
| --- | --- |
| 🐝 客户端 | 请求超时后，会不会又提交了一次？ |
| 🐝 API | 重试时有没有沿用原来的请求 ID？ |
| 🐝 测试 | 能不能复现付款成功、响应却丢了的情况？ |
| 👑 主代理 | 哪个解释经得住三边证据的检验？ |

已经查到一半了？在当前对话里补一句 **`swarm it`** 就行。只改个错别字？派一只蜂足够了。

## 一条命令安装

需要支持子代理的本地 Codex、Git 和用于检查负载的 Node.js LTS。无需安装 npm 依赖、申请额外的 API 密钥或配置 Fleet。

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

在新开的 Codex 对话中直接点名调用。

```text
$swarm-it 帮我检查这次改动的逻辑、无障碍体验和遗漏的测试。
```

**想让那两个单词更稳定地触发协作？** 把下面这行加到当前生效的 `AGENTS.md`，然后新开对话。跨项目使用时，通常加在 `~/.codex/AGENTS.md`。

```md
当我把“swarm it”用作口令时，对当前任务使用 swarm-it 技能。引用、否定或询问词义时忽略。
```

## 蜂群全出动，电脑还能喘口气

主代理会先数清能并行的任务和可用名额，再通过[本地脚本](../scripts/local-budget.cjs)判断这一轮能派多少只蜂。补位前会再检查一次。它不会修改永久配置，也不需要后台常驻服务。

| 假设有 6 项独立任务和 6 个空闲名额 | 新增子代理 | 本机可用工作进程 |
| --- | ---: | ---: |
| 8 个逻辑核心，CPU 空闲 75%，内存压力正常 | 6 | 4 |
| 同一台电脑，内存压力升至警告 | 3 | 0 |
| 内存压力危急 | 0 | 0 |

以上是**调度示例**。对本机重活，脚本以预留总 CPU 算力的 20% 为目标。内存警告时，子代理目标总数减半并向上取整，重活暂缓。读不到完整负载时，Codex 可以分批试探。这些建议不具备系统级强制力。实际能启动多少还受会话限制，并行也可能消耗更多额度、花费更长时间。

## 打开蜂箱看看

进入克隆下来的目录，运行和 Codex 一样的检查。两个参数依次是**符合派发条件的新任务数**和**正在运行的子代理数**。脚本只给出建议，不会自行启动代理。

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

脚本只用 Node 内置模块和本机系统读数，不发网络请求。Codex 沿用原来的权限和数据处理方式。欢迎翻看[技能说明](../SKILL.md)和[测试用例](../tests/local-budget.test.cjs)，也欢迎提交 PR，告诉我们什么任务曾让你的电脑风扇原地起飞。

[MIT](../LICENSE) · 独立社区项目，与 OpenAI 无隶属关系。
