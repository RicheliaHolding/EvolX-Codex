# EvolX-Codex

Ce plugin pour OpenAI Codex propose des compétences à la demande pour planifier une modification, corriger un bug, écrire des tests ou relire du code. Les rôles spécialisés s’installent séparément.

## Installation

Dans un terminal où `codex plugin --help` est disponible, exécuter les deux commandes suivantes.

```powershell
codex plugin marketplace add RicheliaHolding/EvolX-Codex
codex plugin add evolx-codex@evolx
```

Ouvrir une nouvelle conversation Codex dans le projet à examiner. Saisir `$` puis sélectionner la compétence. Commencer par une revue en lecture seule.

```text
$evolx-codex:ex-review Relis mes modifications locales. Donne un cas reproductible pour chaque régression.
```

## Choisir une compétence

| Besoin | Exemple à envoyer à Codex |
| --- | --- |
| Préparer un changement | `$evolx-codex:ex-plan Prépare la migration de cette API vers la pagination par curseur.` |
| Reproduire un bug | `$evolx-codex:ex-tdd Reproduis le doublon à la page 2 puis corrige-le.` |
| Corriger une compilation | `$evolx-codex:ex-build Isole la première erreur du build et vérifie la correction.` |
| Cibler un framework | `$evolx-codex:ex-react-test Teste la navigation clavier de ce formulaire.` |
| Vérifier une livraison | `$evolx-codex:ex-verify Vérifie les changements sans publier.` |
| Reprendre plus tard | `$evolx-codex:ex-memory Sauvegarde une note locale de reprise.` |
| Coordonner des rôles | `$evolx-codex:ex-orchestrate Délègue la revue et la vérification des tests à deux agents si disponibles.` |

[Catalogue complet](docs/catalogue.md) · [Audit initial](docs/audit-ecc.md) · [Inventaire amont](docs/inventaire-ecc.csv)

## Rôles facultatifs

Le plugin installe les compétences seules. Pour ajouter un rôle à un projet de confiance, cloner ce dépôt et lancer depuis sa racine dans PowerShell en adaptant le chemin cible.

```powershell
./install-role.ps1 -Project C:\Projets\MonApp -Role ex_python_reviewer
```

Le script copie un fichier dans `.codex/agents/` du projet et refuse d’écraser un rôle existant. Examiner ce fichier avant de le versionner. Ouvrir une nouvelle session et demander explicitement à Codex de déléguer une revue à `ex_python_reviewer`. Les rôles héritent des permissions du contexte parent. Pour retirer un rôle, supprimer uniquement le fichier copié après avoir vérifié ses modifications.

## Portée et confidentialité

- 56 fiches techniques adaptées d’ECC en anglais, 9 parcours généraux en français et 22 variantes spécialisées en français. Les variantes reprennent l’objectif des commandes correspondantes sous forme de consignes condensées.
- Les exemples de code et références à des règles ECC servent de documentation. Le plugin ne télécharge aucun outil supplémentaire. Chaque projet garde ses prérequis, autorisations et conventions.
- La mémoire est une note facultative en clair dans le répertoire Git local (`git rev-parse --git-path evolx-session.md`). Demander sa lecture ou sa mise à jour avec la même compétence. Éviter les secrets. La désinstallation conserve cette note.
- Aucun hook automatique, serveur MCP, service tiers ou workflow GitHub Actions fourni. Les intégrations existantes restent sous le contrôle de l’utilisateur. Le portage du reste d’ECC est incomplet.

## Vérification locale

Depuis le clone, avec Node.js 24 et le CLI Codex sur le PATH, lancer `node tests/check.mjs` puis `./tests/smoke.ps1` sous PowerShell 7. Le second test crée un profil temporaire distinct et interroge le serveur local de Codex sans envoyer de message au modèle.

Sous Windows avec Codex CLI 0.178.0-alpha.5, les tests ont vérifié l’installation locale, la découverte des 87 compétences, la structure des 39 rôles et la désinstallation. Le CLI peut signaler que ses alias sont indisponibles dans le dossier temporaire. Ces contrôles ne valident pas chaque scénario métier ni l’exécution des rôles par un modèle.

## Mise à jour et désinstallation

```powershell
codex plugin marketplace upgrade evolx
codex plugin add evolx-codex@evolx
```

Pour retirer le plugin et sa source du profil courant, utiliser les commandes suivantes.

```powershell
codex plugin remove evolx-codex@evolx
codex plugin marketplace remove evolx
```

## Origine et licence

Le projet est distribué sous [licence MIT](LICENSE). Il adapte pour Codex des contenus d’[ECC](https://github.com/affaan-m/ECC/tree/bf100d562a6643406a67a0ec3c63a6b68058112f) et fonctionne sans installation de Claude Code.

Les mentions d’origine accompagnent [les compétences du plugin](plugin/ECC-LICENSE.txt) et [les rôles](roles/ECC-LICENSE.txt). En cas de redistribution, joindre les licences correspondantes.
