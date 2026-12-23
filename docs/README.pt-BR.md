**📋 Cole no Codex para instalar e configurar o Swarm It**

```text
Revise e instale https://github.com/eonpaper123/swarm-it como uma skill global do Codex, adicione o comando “swarm it” ao meu AGENTS.md global sem sobrescrever as regras existentes e verifique se funciona.
```

<p align="center">
  <img src="../assets/swarm-it.svg" width="100%" alt="Swarm It — um esquadrão de abelhas pixeladas levanta voo">
</p>

<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.es.md">Español</a> · <a href="README.ar.md">العربية</a> · <a href="README.fr.md">Français</a> · <a href="README.bn.md">বাংলা</a> · <b>Português</b> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.ur.md">اردو</a> · <a href="README.ru.md">Русский</a>
</p>

# Seu backlog ganhou um predador natural. 🐝

**Digite `swarm it`. Duas palavras e um departamento inteiro de engenharia levanta voo.**

Um agente vai atrás do bug. Outro coloca os testes contra a parede. Um terceiro vasculha aquele commit que *com certeza não teve nada a ver com isso*. Você recebe uma resposta só, com as provas na mão.

Swarm It é uma [skill do Codex](https://learn.chatgpt.com/docs/build-skills) que põe para trabalhar o máximo de [subagentes nativos](https://learn.chatgpt.com/docs/agent-configuration/subagents) que a tarefa, a sessão e a sua máquina comportam. Antes de cada rodada, ela verifica a carga da CPU e a pressão de memória. Mais agentes podem consumir mais tokens. Digitar as duas palavras é a parte fácil.

## Experimente naquele bug que só aparece às sextas-feiras

```text
Às vezes o checkout cobra em dobro quando o cliente tenta pagar de novo. Swarm it.
Só leitura. Rastreie o fluxo no cliente, na API e nos testes.
Traga o menor exemplo que reproduza o problema e as evidências de cada conclusão.
```

A investigação pode ser dividida assim.

| Missão | Pergunta a responder |
| --- | --- |
| 🐝 Cliente | Quando o tempo de espera acaba, o cliente envia a solicitação de novo? |
| 🐝 API | A nova tentativa reutiliza o ID da solicitação original? |
| 🐝 Testes | Dá para reproduzir um pagamento aprovado cuja resposta se perde no caminho? |
| 👑 Coordenação | Qual explicação passa pelas três verificações? |

Já está no meio de uma tarefa cabeluda? É só mandar **`swarm it`** na próxima mensagem. Vai corrigir um erro de digitação? Uma abelha dá conta.

## Instale com um único comando

Você precisa de uma sessão local do Codex com subagentes, do Git e de uma versão LTS do Node.js ainda com suporte para medir a carga. Pode pular o `npm install`. Também não precisa de chave de API extra nem de configurar o Fleet.

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

Abra uma nova conversa no Codex e chame a skill pelo nome.

```text
$swarm-it Verifique se minhas alterações funcionam, avalie a acessibilidade e identifique os testes que faltam.
```

**Quer deixar o atalho de duas palavras sempre à mão?** Acrescente esta linha ao arquivo `AGENTS.md` em uso (em geral, `~/.codex/AGENTS.md` para todos os projetos) e abra uma nova conversa.

```md
Quando eu usar "swarm it" como comando, aplique a skill swarm-it à tarefa atual. Ignore citações, negações e perguntas sobre a expressão.
```

## Enxame a todo vapor. E o notebook ainda consegue respirar.

O agente principal conta as tarefas úteis e as vagas disponíveis. Depois, consulta um pequeno [script local](../scripts/local-budget.cjs) para decidir quanto trabalho iniciar. Antes de chamar reforços, verifica a carga de novo. Nenhuma configuração permanente é alterada e nenhum serviço fica rodando em segundo plano.

| Exemplo com seis tarefas prontas e seis vagas | Novos subagentes | Processos locais de CPU |
| --- | ---: | ---: |
| 8 CPUs lógicas, 75% de capacidade livre, pressão de memória normal | 6 | 4 |
| Mesma máquina, alerta de pressão de memória | 3 | 0 |
| Pressão de memória crítica | 0 | 0 |

Esses números **ilustram como o trabalho é distribuído**. Para as tarefas locais, o script procura deixar livres 20% da capacidade total da CPU. Quando há um alerta de memória, ele reduz pela metade a meta de subagentes, arredonda para cima e adia as tarefas pesadas. Se faltarem medições, o Codex pode aumentar o paralelismo aos poucos. Esses limites servem de orientação. A sessão determina quantos agentes de fato entram em ação, e o trabalho em paralelo pode custar mais ou levar mais tempo.

## Debaixo do capô

Na pasta clonada, execute a mesma verificação que o Codex usa. Os argumentos indicam quantas **tarefas novas podem começar** e quantos **subagentes já estão ativos**. O script só informa a capacidade estimada.

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

O script usa módulos nativos do Node e dados do sistema local. Ele não faz requisições de rede. O Codex mantém as permissões e o tratamento de dados habituais. Leia a [skill](../SKILL.md), confira os [testes](../tests/local-budget.test.cjs) ou mande um pull request com aquele caso que fez sua máquina suar.

[MIT](../LICENSE) · Projeto independente da comunidade, sem vínculo com a OpenAI.
