# ProjetIA - Chat CLI avec Hugging Face

Petit projet Node.js pour discuter avec une IA depuis le terminal en utilisant une cle API Hugging Face.

## Prerequis

- Node.js 18+ (Node 20+ recommande)
- Un compte Hugging Face
- Une cle API Hugging Face valide

## Installation

```bash
npm install
```

## Configuration

Creer un fichier `.env` a la racine du projet:

```env
HF_API_KEY=ton_token_hf_ici
HF_MODEL=ServiceNow-AI/Apriel-1.6-15b-Thinker
```

Notes:
- `HF_API_KEY` est obligatoire.
- `HF_MODEL` est optionnel (un modele par defaut est deja configure).

## Lancer le projet

```bash
npm start
```

Tu verras:

```text
💬 Ta question :
```

Tape ta question, puis appuie sur Entree.

## Fonctionnement

- Le script charge les variables d'environnement via `dotenv`.
- Il envoie la question utilisateur a l'API Hugging Face.
- Il affiche la reponse IA dans le terminal.
- En mode interactif, il continue en boucle.
- En mode non interactif (ex: pipe), il traite une question puis se ferme proprement.

## Securite et robustesse deja ajoutees

- Verification de presence de `HF_API_KEY` au demarrage
- `try/catch` sur les sections critiques
- Gestion des erreurs globales:
  - `unhandledRejection`
  - `uncaughtException`
- Fermeture propre de `readline` pour eviter les erreurs de double fermeture
- Gestion de `Ctrl+C` (`SIGINT`)

## Erreurs frequentes

- **"HF_API_KEY manquant"**
  - Ajoute `HF_API_KEY` dans le fichier `.env`.

- **Erreur provider / modele non supporte**
  - Change `HF_MODEL` vers un modele disponible sur ton compte/providers.
  - Verifie les providers actifs dans tes parametres Hugging Face.

- **Pas de reponse ou reponse vide**
  - Reessaye avec une question plus precise.
  - Verifie ta connexion reseau et les quotas/eventuelles limitations.

## Arborescence simple

- `index.js` : logique principale du chat CLI
- `.env` : configuration locale (non versionnee idealement)
- `package.json` : scripts et dependances

## Commandes utiles

- Installer les dependances: `npm install`
- Lancer le chat: `npm start`

## Ameliorations possibles

- Historique de conversation multi-messages
- Retry automatique sur erreurs reseau temporaires
- Export des conversations en fichier
- Interface web simple (au lieu du terminal)

