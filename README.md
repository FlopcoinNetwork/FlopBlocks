# FlopBlocks

Block explorer front-end and API for the Flopcoin network.

FlopBlocks is a fork of [eIquidus](https://github.com/team-exor/eiquidus) v1.103.0 by Team Exor,
which itself descends from the [Iquidus Explorer](https://github.com/iquidus/explorer) by
Luke Williams (Iquidus Technology) and the Ciquidus/Chaincoin forks. It is adapted and maintained
by the **Flopcoin Network** team. Upstream copyright notices are preserved in [LICENSE](LICENSE).

Flopcoin-specific changes on top of eIquidus 1.103.0:

- `lib/nodeapi.js`: strict `/api/getblockhash?index=` handler, Express 5 compatible routing and
  `Object.prototype.hasOwnProperty.call` (prototype-pollution safe).
- `lib/markets/nonkyc.js`: current NonKYC ticker schema.
- `lib/apis/coingecko.js`: explicit `User-Agent`.
- `lib/explorer.js`: external GeoIP lookups disabled (peer IPs are never sent to third parties).
- `bin/instance`: Express listens on `127.0.0.1` only (put nginx/TLS in front).
- Defaults in `settings.json.template`: Flopcoin Core RPC on `127.0.0.1:32551`, social links to
  official channels.

## Features

- Block, transaction and address pages.
- REST + legacy JSON-RPC read-only bridge (`/api/*`, `/ext/*`).
- Market data sync (prices from configured exchanges, e.g. NonKYC).
- Local-only GeoIP (external geo lookups disabled by policy).

## Deployed instance

- <https://explorer.flopcoin.net>

## Setup

Requirements: Node.js 20 LTS, MongoDB 7, a fully synced Flopcoin Core node with `txindex=1`
(`server=1`, RPC on `127.0.0.1:32551`).

```bash
npm install --omit=dev
cp settings.json.template settings.json   # settings.json is git-ignored
# edit settings.json: dbsettings.user/password, wallet.username/password (= rpcuser/rpcpassword
# from flopcoin.conf), webserver.port (default 3001)
npm run sync-blocks       # initial index (long)
npm start                 # or: npm run start-pm2
```

The public API (`/api/getblockcount`, `/api/getblockhash?index=`, `/api/getblock?hash=`,
`/api/getrawtransaction?txid=&decrypt=1`, `/api/getnetworkhashps`, `/ext/getmoneysupply`, …) is
documented on the explorer's *API* page. Control value for integrators: block `943857` =
`7af08c9c55a6707ef5a81dcf53ed1c61351d57ee27b59c13481e0e2b28628115`.

## Security

- Dangerous RPC methods are blocked at the bridge (`nodeapi.js`).
- Never expose the node RPC to the public Internet.

## Contact

<team@flopcoin.net> · <https://flopcoin.net>

## License

BSD-3-Clause, inherited from eIquidus/Iquidus (see [LICENSE](LICENSE)). Copyright (c) 2019-2025
The Exor Community, (c) 2017 The Chaincoin Community, (c) 2015 Iquidus Technology, (c) 2015 Luke
Williams; Flopcoin-specific changes (c) 2026 Flopcoin Network, same licence.
