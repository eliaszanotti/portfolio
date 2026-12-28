# Déploiement

Depuis `start/`, lancer :

```sh
bun run deploy
```

Cette commande construit l’application puis lance `wrangler deploy`. La configuration Worker se trouve dans `start/wrangler.jsonc` (nom : `portfolio`). Le dépôt ne documente pas d’autres variables d’environnement ni la procédure d’authentification Cloudflare.
