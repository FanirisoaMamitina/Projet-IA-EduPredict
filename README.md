# EduPredict

Aide à la décision : niveau de risque d’échec (faible, moyen, élevé) après la première période.

## Lancer
    docker compose up --build
Interface : http://localhost:3000. API et documentation : http://localhost:8000/docs.
Variables : voir `.env.example` (copier en `.env` pour les modifier).
`docker compose down` conserve l’historique ; ajouter `-v` l’efface.

## Tests
    pip install -r requirements-dev.txt
    python -m pytest

## Modèle
- Données : UCI Student Performance, `student-mat.csv` (395 élèves), licence CC BY 4.0.
- Cible : G3 < 10 élevé, 10 à 13 moyen, 14 ou plus faible. G2 et G3 ne sont jamais des entrées.
- Random Forest dans un pipeline scikit-learn. Test (79 élèves) : accuracy 0,72, F1 macro 0,73.

## API
`GET /health`, `GET /model/metrics`, `POST /predict`, `GET /predictions`, `GET /stats`.

## Limites
Petit échantillon portugais ; scores non calibrés ; la date de relevé des absences est inconnue
(fuite possible) ; la connexion du frontend est une démonstration sans sécurité réelle ;
l’API n’est pas authentifiée : usage local uniquement.
