# DelayShield: блокчейн-частина (ЛР 2)

Три контракти: `OrderManager` (автомат станів, EIP-712, ціна/штраф), `EscrowVault` (кошти, pull-виплати),
`TrustRegistry` (репутація, журнал прогнозів, Brier по `modelHash`).

## Встановлення

```bash
npx hardhat --init          # Hardhat 3, Mocha + Ethers, TypeScript
npm i @openzeppelin/contracts@^5 dotenv
cp .env.example .env
```

Скрипти для `package.json`:

```json
"scripts": {
  "test": "hardhat test",
  "coverage": "hardhat test --coverage",
  "gas": "hardhat run scripts/gas-report.ts",
  "demo": "hardhat run scripts/demo.ts",
  "node": "hardhat node"
}
```

## Перевірки

```bash
npx hardhat test                      # модульні, інтеграційні, негативні, фазинг-тести
npx hardhat test --coverage           # покриття (HTML у coverage/html)
$env:GAS_LABEL="after"; npx hardhat run scripts/gas-report.ts   # газ, вартість, діаграма (gas/)
$env:FUZZ_STEPS="30000"; npx hardhat test test/fuzz.invariants.test.ts
```

## Демонстрація

```bash
npx hardhat run scripts/demo.ts       # усе в одному процесі: розгортання, наповнення, сценарій, цілісність
```

Постійна локальна мережа (кілька запусків над одним станом):

```bash
npx hardhat node                                                   # термінал 1
npx hardhat run scripts/deploy.ts --network localhost              # термінал 2
npx hardhat run scripts/seed.ts --network localhost
npx hardhat run scripts/scenario.ts --network localhost
npx hardhat run scripts/verify-integrity.ts --network localhost
```

## Sepolia

У `.env` задайте `SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY` (він же власник), `ORACLE_SIGNER_PRIVATE_KEY`,
`ARBITER_ADDRESS`, `ETHERSCAN_API_KEY`. Ключі тільки тестові.

```bash
npx hardhat run scripts/deploy.ts --network sepolia     # адреси -> deployments/sepolia.json, друкує команди verify
npx hardhat verify --network sepolia <адреса> <аргументи>   # (команди надруковано скриптом)
npx hardhat run scripts/seed.ts --network sepolia
npx hardhat run scripts/scenario.ts --network sepolia   # ~2-4 хв: чекає дедлайн у реальному часі
```

Для демо в публічній мережі сценарій виставляє `graceHours = 0` (час не перемотати), тож затримка в 30 секунд
округлюється до години й штрафується. Гаманці замовника, перевізника й отримувача створюються автоматично й
фінансуються розгортальником (ключі в `offchain-store/demo-actors.json`, файл поза git).

## Адреси в Sepolia

| Контракт | Адреса |
|---|---|
| EscrowVault | _заповнити після розгортання_ |
| TrustRegistry | _заповнити після розгортання_ |
| OrderManager | _заповнити після розгортання_ |

Якщо TypeScript скаржиться на імпорти з розширенням `.ts`, додайте до `tsconfig.json`
`"allowImportingTsExtensions": true` і `"noEmit": true`.
