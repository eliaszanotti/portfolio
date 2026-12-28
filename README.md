# Portfolio

[eliaszanotti.com](https://eliaszanotti.com)

## Stack

- **TanStack Start** - Framework
- **Cloudflare Workers** - Hébergement
- **Bun** - Gestionnaire de paquets
- **Node.js 22.12+** - Runtime requis par Vite et Wrangler avec Cloudflare Workers
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Biome** - Linting & formatting

## Développement

```sh
cd start
bun install
bun run dev
```

Pour prévisualiser le build en local :

```sh
bun run build
bun run start --port 4173
```

Pour construire et déployer sur Cloudflare Workers :

```sh
bun run deploy
```
