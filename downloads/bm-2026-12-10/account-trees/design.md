# Account Trees and explicitly allowed Root grafts

Branch Mathematics software prototype · 10 December 2026. A runnable local, permissioned, hash-linked ledger with real Ed25519 signing and a separately typed graft recipient. It is intentionally not connected to a real network or funds.

## Try it

Use Python 3.11+ and install the tested dependency with `python -m pip install -r requirements.txt` in a virtual environment. Run `python demo.py` for one valid wallet transfer, a denied graft into the account Tree, and the same authorized evidence accepted into the report Tree without changing balances. Run `python -m unittest -v` for 25 defensive and behavioral tests. The example generates disposable in-memory keys; never supply a real wallet.

## Two doorways and neither is a direct write

- **Account Tree:** Contains its local accounts, balances, next nonces, opening heights and ordered payment blocks. A payment signs the sender, recipient, quantity, sequence number and the destination Tree context (network, Tree instance and its genesis configuration). The Tree checks the signature, sequence and funds and performs its own internal debit and credit. Its entry point does not accept any Root, even its own legitimate export. The first valid credit creates an Account Seed. A zero balance does not erase it.
- **Report Tree:** Accepts only a typed balance-state commitment that matches its explicit Passport (source context, Root kind and exporter public key), its own exact destination identity and a locally pinned source block/state commitment. The exporter role is distinct from normal spending. A report graft is recorded once and never has a reference that can change the originating account ledger. This prototype deliberately does not support settlement between two account Trees.
- **Journal:** Both histories can be exported without private keys and replayed against an independently supplied expected head and original local configuration. The journal is not allowed to choose its own head.

## What verification establishes

In this prototype's state machine, each accepted payment block must follow a domain-bound valid wallet authorization and the ledger rules. A different Tree context, unauthorized account signature, stale nonce, graft presented as payment, or unsupported kind does not pass that entry point. A successful report Root is accepted as evidence under the configured Passport and pinned checkpoint, not as write authority. Tests exercised correct and rejected operations, replay of both journals, a 100-payment conservation sequence, wrong Tree/network/genesis mismatch, and unchanged balances after report grafting. These are scoped regression tests and a small local prototype, not a general certification.

Root source pins and expected heads are trusted local inputs; there is no peer-to-peer consensus, decentralized finality, fee system, production keystore, external account enrollment, wallet UI, confidentiality guarantee, or secure cross-Tree value bridge. The implementation trusts the host process and does not claim isolation from arbitrary code already running in it. Standard [Ed25519 operations](https://cryptography.io/en/latest/hazmat/primitives/asymmetric/ed25519/) come from the cryptography library. BM supplies the explicit Tree/Root/Passport structure and separate receiver contracts, not a new cryptographic primitive.
