// Наповнення системи демонстраційними даними.
// Локально (постійна мережа):  npx hardhat node   ->   npx hardhat run scripts/deploy.ts --network localhost
//                              npx hardhat run scripts/seed.ts --network localhost
// Sepolia: npx hardhat run scripts/seed.ts --network sepolia
import { network } from "hardhat";
import { buildContext, seedSystem } from "./lib/demo.ts";

const conn = (await network.create()) as any;
const ctx = await buildContext(conn.ethers, conn.networkName ?? "default");
await seedSystem(ctx);
