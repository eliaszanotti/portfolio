# Démarrage

## Prérequis

- Bun 1.4.5, indiqué par `packageManager` dans `start/package.json`.
- Node.js 22.24 ou plus récent. Les scripts exécutent Vite et Wrangler sous Node pour le runtime Cloudflare Workers. Node.js 22.12 échoue au chargement de `undici` pendant le build.

## Développement

Depuis la racine du dépôt :

```sh
cd start
bun install
bun run dev
```

Vite écoute sur `0.0.0.0`; le port par défaut est `5173`.

## Prévisualisation du build

Depuis `start/`, après une build :

```sh
bun run build
bun run start --port 4173
```

Wrangler sert le Worker construit sur le port `4173`.
