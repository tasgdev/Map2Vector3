# Map2Vector3

A browser-local ER:LC map coordinate converter. Each LocationX / LocationZ value is multiplied by **0.00018674136321195144725**, using exact decimal arithmetic. Outputs are X and Z components; no Y value is inferred.

## Development

Requires Node.js 24 and pnpm (version pinned in package.json).

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Enter map coordinates, optionally enter a player username, and copy the coordinates or either teleport command:

```text
:toc X, Z
:tpc Player X, Z
```

Blank or invalid coordinates disable copying. Inputs accept signed decimals up to 40 characters. The player field accepts letters, numbers, and underscores, up to 20 characters.

## Production / Nixpacks

Point your deployment at this repository and select Nixpacks. The included `nixpacks.toml` installs the locked dependencies, builds Next.js, and serves on `0.0.0.0:$PORT` (default 3000). No secrets, database, or external API are required. Configure your domain with HTTPS for clipboard access.

```sh
pnpm lint
pnpm test
pnpm exec tsc --noEmit
pnpm build
pnpm start --hostname 0.0.0.0
```

The conversion happens locally; coordinate inputs are not sent to a server or persisted. This independent tool is not affiliated with ER:LC or Roblox.

The input component and shared helpers are sourced from [beUI](https://beui.dev/components/motion/input). Interaction styling respects reduced motion; numeric outputs update immediately.
