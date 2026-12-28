# Build

Depuis la racine du dépôt :

```sh
cd start
bun run build
```

Requiert Bun 1.4.5 et Node.js 22.24 ou plus récent. La sortie est dans `start/dist/client/` et `start/dist/server/`. Pour prévisualiser : `bun run start --port 4173` depuis `start/`.

## Runtime Node validé

Node.js 22.12.0 échoue pendant le chargement de `vite.config.ts` avec `TypeError: Cannot read properties of undefined (reading 'bind')` dans `undici/lib/interceptor/decompress.js`. Le build a réussi avec Node.js 22.24.0. Vérifier les versions avant le build :

```sh
node --version
bun --version
```

Si Node.js n’est pas installé sur Linux x64, installer la version validée dans `/tmp`, puis lancer le build et le serveur avec ce runtime :

```sh
curl -fL https://nodejs.org/dist/v22.24.0/node-v22.24.0-linux-x64.tar.xz \
  -o /tmp/node-v22.24.0-linux-x64.tar.xz
tar -xJf /tmp/node-v22.24.0-linux-x64.tar.xz -C /tmp
export PATH="/tmp/node-v22.24.0-linux-x64/bin:$PATH"
cd /home/elias/Documents/brain/projects/portfolio/start
bun run build
bun run start --port 4173
```
