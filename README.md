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


## Адреси в Sepolia

| Контракт | Адреса |
|---|---|
| EscrowVault | 0x5737Da46C3C381a002e57906b90eaCA417435659 |
| TrustRegistry | 0x6a1279965a2c83e7e3E675b58De95742f2Bc8676 |
| OrderManager | 0xe5b36f244ac558B0715FA5370240736846E02E0C |


