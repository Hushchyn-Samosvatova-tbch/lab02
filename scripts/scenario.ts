// Головний сценарій теми (затримка -> штраф -> репутація -> порівняння прогнозу з фактом).
//   npx hardhat run scripts/scenario.ts --network localhost
//   npx hardhat run scripts/scenario.ts --network sepolia
import { network } from "hardhat";
import { buildContext, runMainScenario } from "./lib/demo.ts";

const conn = (await network.create()) as any;
const ctx = await buildContext(conn.ethers, conn.networkName ?? "default");
await runMainScenario(ctx);
