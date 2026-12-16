---
name: ex-python-review
description: "python — Relire un diff local ou une branche pour repérer les régressions."
---

# python-review

Déterminer la base demandée. Sans base, examiner séparément les changements indexés, non indexés et les nouveaux fichiers pertinents. Suivre chaque changement chez ses appelants. Pour chaque anomalie indiquer le fichier et la ligne modifiée, le scénario déclencheur, son effet et un test de régression. Classer par gravité. Si aucun défaut démontré, préciser les zones non vérifiées. Ne rien modifier.

Points spécifiques à vérifier selon le projet : pyproject.toml, environnement du projet et fixtures pytest.
