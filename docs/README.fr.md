**📋 Collez ce texte dans Codex pour installer et configurer Swarm It**

```text
Examine puis installe https://github.com/eonpaper123/swarm-it pour tous mes projets Codex, ajoute la commande « swarm it » à mon fichier AGENTS.md global sans écraser les règles existantes et vérifie que tout fonctionne.
```

<p align="center">
  <img src="../assets/swarm-it.svg" width="100%" alt="Swarm It — une escadrille d’abeilles en pixels prend son envol">
</p>

<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.es.md">Español</a> · <a href="README.ar.md">العربية</a> · <b>Français</b> · <a href="README.bn.md">বাংলা</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.ur.md">اردو</a> · <a href="README.ru.md">Русский</a>
</p>

# Votre backlog a trouvé son prédateur naturel. 🐝

**Tapez `swarm it`. Deux mots, et tout un service d’ingénierie prend son envol.**

Un agent traque le bug. Un autre fait parler les tests. Un troisième fouille dans ce fameux commit qui *n’y est forcément pour rien*. Vous recevez une seule réponse, preuves à l’appui.

Swarm It est une [compétence pour Codex](https://learn.chatgpt.com/docs/build-skills) qui mobilise autant de [sous-agents natifs](https://learn.chatgpt.com/docs/agent-configuration/subagents) que le permettent la tâche, votre session et votre machine. Elle vérifie la charge du processeur et la pression mémoire avant chaque vague. Multiplier les agents peut faire grimper la consommation de tokens. Les deux mots, c’est la partie facile.

## Essayez sur ce bug qui ne se manifeste que le vendredi

```text
Après une nouvelle tentative de paiement, le client est parfois débité deux fois. Swarm it.
En lecture seule, remonte la piste côté client, dans l’API et dans les tests.
Donne-moi le cas de reproduction minimal et les preuves à l’appui de chaque conclusion.
```

Voici comment l’équipe pourrait se répartir l’enquête.

| Mission | Question à trancher |
| --- | --- |
| 🐝 Client | L’expiration du délai d’attente déclenche-t-elle un deuxième envoi ? |
| 🐝 API | La nouvelle tentative reprend-elle l’identifiant de la requête initiale ? |
| 🐝 Tests | Peut-on reproduire le cas où le paiement aboutit, mais où la réponse se perd ? |
| 👑 Coordination | Quelle explication résiste aux trois vérifications ? |

Vous êtes déjà au beau milieu d’un casse-tête ? Envoyez simplement **`swarm it`** dans le message suivant. Une coquille à corriger ? Une abeille fera l’affaire.

## Une seule commande pour l’installer

Prévoyez une session locale de Codex avec les sous-agents, Git et une version LTS de Node.js encore prise en charge pour mesurer la charge. Pas de `npm install`, pas de clé d’API supplémentaire, pas de Fleet à configurer.

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

Ouvrez une nouvelle conversation dans Codex et appelez la compétence par son nom.

```text
$swarm-it Vérifie que mes modifications fonctionnent, évalue leur accessibilité et repère les tests manquants.
```

**Envie de garder le raccourci en deux mots ?** Ajoutez cette ligne au fichier `AGENTS.md` actif (généralement `~/.codex/AGENTS.md` pour l’ensemble des projets), puis ouvrez une nouvelle conversation.

```md
Quand je donne l’ordre "swarm it", utilise la compétence swarm-it pour la tâche en cours. Ignore les citations, les négations et les questions sur cette expression.
```

## L’essaim tourne à plein régime. Votre portable respire encore.

L’agent principal compte les missions utiles et les places disponibles. Un petit [script local](../scripts/local-budget.cjs) l’aide à décider combien de tâches lancer. Il reprend la mesure avant d’envoyer des renforts. Les réglages permanents restent intacts et aucun service ne tourne en arrière-plan.

| Exemple avec six tâches prêtes et six places libres | Nouveaux sous-agents | Processus de calcul locaux |
| --- | ---: | ---: |
| 8 processeurs logiques, 75% de capacité libre, pression mémoire normale | 6 | 4 |
| Même machine, alerte de pression mémoire | 3 | 0 |
| Pression mémoire critique | 0 | 0 |

Ces chiffres **illustrent la répartition du travail**. Pour les tâches locales, le script cherche à laisser libre 20% de la capacité totale du processeur. En cas d’alerte mémoire, il divise par deux le nombre de sous-agents visé, arrondit à l’entier supérieur et reporte les tâches lourdes. Si des mesures manquent, Codex peut monter en charge progressivement. Ces limites sont indicatives. Le nombre de lancements effectifs dépend de votre session et le travail en parallèle peut coûter plus cher ou prendre plus de temps.

## Sous le capot

Depuis le dossier cloné, lancez la même vérification que Codex. Les arguments indiquent le nombre de **nouvelles missions prêtes à démarrer** et de **sous-agents déjà actifs**. Le script se contente d’estimer la capacité disponible.

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

Le script utilise les modules intégrés à Node et les mesures du système local. Il n’envoie aucune requête réseau. Codex conserve ses autorisations et ses pratiques habituelles de traitement des données. Consultez la [compétence](../SKILL.md), examinez les [tests](../tests/local-budget.test.cjs) ou proposez une pull request avec le cas qui a fait transpirer votre machine.

[MIT](../LICENSE) · Projet communautaire indépendant, sans affiliation avec OpenAI.
