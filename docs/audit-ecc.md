# Audit initial d’ECC pour EvolX-Codex

16 décembre 2026 · [Source figée](https://github.com/affaan-m/ECC/tree/bf100d562a6643406a67a0ec3c63a6b68058112f) · Plugin 2.2.3 · Windows

Le plugin déclare déjà un répertoire de compétences, un fichier MCP et un fichier de hooks. Le premier essai devra vérifier qu’une compétence fonctionne dans un environnement Codex isolé, sans installation de Claude Code.

## Périmètre observé

| Élément | Résultat | Conséquence pour le portage |
| --- | --- | --- |
| Compétences | 328 fichiers directs dans skills/*/SKILL.md, contre 281 annoncés dans le manifeste | Mesurer séparément la découverte par Codex et le fonctionnement réel. |
| Références à Claude | 75 compétences repérées | Distinguer les exemples, les chemins locaux et les dépendances nécessaires. |
| Commandes | 99 fichiers Markdown dont 13 ont une compétence homonyme | Comparer les instructions avant de créer des doublons. |
| Agents | 72 fiches Markdown et 3 rôles TOML de projet (docs-researcher, explorer, reviewer) | Comparer responsabilités et permissions. Les rôles du projet ne sont pas déclarés par le manifeste du plugin. |
| Automatisations | 8 types d’événements côté Claude, SessionStart seul côté Codex | Examiner chaque action et sa prise en charge avant activation. |
| MCP | chrome-devtools dans .mcp.json | Vérifier le serveur et les configurations existantes avant installation. |

Le hook de démarrage reprend PLUGIN_ROOT et définit CLAUDE_PLUGIN_ROOT. Il contient des chemins de repli vers .claude. Cela justifie un essai sans ce dossier. Le code seul ne démontre pas que Claude Code est nécessaire.

## Ordre de travail proposé

1. Préparer un plugin minimal avec une compétence de revue en lecture seule. Conserver la [licence et les mentions d’origine](https://github.com/affaan-m/ECC/blob/bf100d562a6643406a67a0ec3c63a6b68058112f/LICENSE) pour les fichiers repris. Vérifier les licences des ressources tierces.
2. Tester dans un profil temporaire Windows la découverte, l’invocation sur un exemple local et la désinstallation. Vérifier que le profil utilisateur reste inchangé.
3. Traiter les commandes et les rôles par usage. Documenter pour chacun les entrées, le résultat attendu, les permissions et le test.
4. Tester séparément la mémoire et les hooks avec des données fictives. Vérifier les écritures, l’effacement et les erreurs. Laisser les intégrations externes désactivées tant que leur provenance et leurs effets ne sont pas vérifiés.

## Méthode et limites

[Inventaire CSV](./inventaire-ecc.csv) · Comptage par chemin depuis git ls-tree, lecture des manifestes JSON et recherche sensible à la casse de Claude Code, CLAUDE.md, .claude/ et CLAUDE_PLUGIN_ROOT dans les fiches. Le filtre peut manquer des dépendances indirectes. Une mention peut être purement documentaire.

Audit statique uniquement. Aucun script amont exécuté. Aucune validation fonctionnelle des fiches, des services externes ou de la parité des automatisations.
