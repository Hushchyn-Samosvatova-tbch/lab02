# ЛР 2: що робити далі, крок за кроком

Команди для PowerShell з кореня проєкту, крім розділу Slither.

## 0. Оновити файли
1. Зробіть копію своєї теки проєкту про всяк випадок.
2. Розпакуйте архів і скопіюйте вміст теки `delayshield` поверх проєкту із заміною файлів.
3. Не видаляйте свої `package.json`, `package-lock.json`, `node_modules`, `.env`, `gas/`: їх в архіві немає.

## 1. Тести
    npx hardhat test
Очікується 103 passing. Фазинг триває 1-3 хв і друкує рядок «відвідані стани»: там мають бути
Funded, InTransit, Delivered, Settled, Cancelled (і, найімовірніше, Disputed). Зробіть скріншот.

## 2. Покриття
    npx hardhat test --coverage
    start coverage\html\index.html
Скріншот консольної таблиці та HTML-сторінки. У HTML перевірте стовпець Branches (треба >= 85 %).

## 3. Газ
Контракти після ваших замірів не змінювались, тож `gas/compare.md` і `gas/gas-chart.svg` чинні.
Відкрийте `gas\gas-chart.svg` у браузері та зробіть скріншот.
НЕ запускайте з GAS_LABEL="before": це затре «старі» цифри новими.
Для актуального курсу (без шкоди для «before»):
    $env:ETH_USD="ваш курс"; $env:GAS_PRICE_LOW_GWEI="2"; $env:GAS_PRICE_HIGH_GWEI="30"
    $env:GAS_LABEL="after"; npx hardhat run scripts/gas-report.ts

## 4. Демонстрація локально
    npx hardhat run scripts/demo.ts
Скріншоти: головний сценарій, «Прогноз проти факту», перевірка цілісності.

## 5. GitHub і CI
    git init
    git add .
    git status          # переконайтесь, що НЕМАЄ .env, node_modules, offchain-store
    git commit -m "Lab 2: DelayShield contracts"
    git branch -M main
    git remote add origin <URL вашого репозиторію>
    git push -u origin main
`package-lock.json` має бути закомічений (CI виконує `npm ci`). Відкрийте вкладку Actions,
дочекайтесь обох завдань, зробіть скріншот. Якщо червоне, надішліть лог кроку, що впав.

## 6. Slither (через WSL)
Один раз у PowerShell від адміністратора: `wsl --install`, потім перезавантаження. Далі в Ubuntu:

    sudo apt update && sudo apt install -y python3-venv
    python3 -m venv ~/slither && source ~/slither/bin/activate
    pip install slither-analyzer solc-select
    solc-select install 0.8.28 && solc-select use 0.8.28
    cd /mnt/s/nure/4_semester_7/tbch/labs/lab2/delayshield_v2
    for c in OrderManager EscrowVault TrustRegistry; do
      slither contracts/$c.sol --compile-force-framework solc \
        --solc-remaps "@openzeppelin/=node_modules/@openzeppelin/" \
        --filter-paths "node_modules|mocks"
    done 2>&1 | tee slither-report.txt

Якщо диска `/mnt/s` у WSL немає, скопіюйте проєкт на диск C: (`/mnt/c/...`).
Надішліть мені `slither-report.txt`: кожне зауваження треба розібрати у звіті.
Ненульовий код виходу, коли є зауваження, - нормально.

## 7. Sepolia
Потрібно: окремий ТЕСТОВИЙ гаманець (MetaMask), Sepolia ETH з faucet (бажано від 0,1),
RPC URL (Alchemy або Infura), API-ключ Etherscan.

    copy .env.example .env     # лише якщо .env ще немає

Заповніть у `.env`:
- SEPOLIA_RPC_URL
- DEPLOYER_PRIVATE_KEY (тестовий гаманець; він же власник)
- ORACLE_SIGNER_PRIVATE_KEY - новий ключ:
  `node -e "console.log(require('ethers').Wallet.createRandom().privateKey)"`
- ETHERSCAN_API_KEY
- ARBITER_ADDRESS - будь-яка ваша друга тестова адреса
- OWNER_ADDRESS залиште порожнім
- додайте рядок DEMO_FUND_ETH=0.01 (скільки отримає кожен із 5 демо-гаманців)

Далі по черзі:

    npx hardhat --build-profile production run scripts/deploy.ts --network sepolia

Скрипт надрукує три команди `npx hardhat verify ...`. Виконайте кожну. Потім:

    npx hardhat run scripts/seed.ts --network sepolia
    npx hardhat run scripts/scenario.ts --network sepolia
    npx hardhat run scripts/verify-integrity.ts --network sepolia

Сценарій чекає дедлайн у реальному часі (кілька хвилин). Він ставить graceHours = 0 для нових
замовлень, щоб штраф спрацював без багатогодинного очікування: згадайте це на захисті.

Скріншоти: вкладка Contract (Verified) для кожного контракту й транзакції createOrder,
confirmReceipt, withdraw на sepolia.etherscan.io. Адреси впишіть у таблицю в README.md і
закомітьте разом із `deployments/sepolia.json`.

## 8. Перед здачею
- [ ] 103 тести, покриття (рядки й гілки)
- [ ] звіт Slither з розбором
- [ ] таблиця газу, порівняння, діаграма, вартість
- [ ] адреси в Sepolia, код верифіковано
- [ ] посилання на репозиторій, зелений CI
- [ ] звіт (чернетка таблиці змін - docs/changes-vs-lr1.md)
