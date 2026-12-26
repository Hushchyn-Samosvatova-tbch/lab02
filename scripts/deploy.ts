/**
 * Розгортання DelayShield.
 *   Локально (in-process):  npx hardhat run scripts/deploy.ts
 *   Sepolia:                npx hardhat run scripts/deploy.ts --network sepolia
 *
 * Змінні середовища (див. .env.example): OWNER_ADDRESS, ARBITER_ADDRESS,
 * ORACLE_SIGNER_PRIVATE_KEY. Якщо не задані (локально), використовуються акаунти Hardhat
 * і демонстраційний ключ оракула.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { network } from "hardhat";
import { deployAll } from "./lib/deploy.ts";
import { getOracleWallet } from "./lib/actors.ts";

const { ethers, networkName } = (await network.create()) as any;

const signers = await ethers.getSigners();
const deployer = signers[0];

const owner = process.env.OWNER_ADDRESS || deployer.address;
const arbiter = process.env.ARBITER_ADDRESS || (signers[1] ?? deployer).address;
const chainId: bigint = (await ethers.provider.getNetwork()).chainId;
// Локально - демонстраційний ключ (його ж використовують scripts/seed.ts і scenario.ts);
// у публічній мережі потрібен ORACLE_SIGNER_PRIVATE_KEY.
const oracleWallet = getOracleWallet(chainId);

console.log(`Мережа: ${networkName ?? "default"}`);
console.log(`Розгортальник: ${deployer.address}`);
console.log(`Власник: ${owner} | Арбітр: ${arbiter} | Оракул: ${oracleWallet.address}`);

const res = await deployAll(ethers, { owner, oracleSigner: oracleWallet.address, arbiter });

const addresses = {
  network: networkName ?? "default",
  chainId: Number((await ethers.provider.getNetwork()).chainId),
  deployer: deployer.address,
  owner,
  arbiter,
  oracleSigner: oracleWallet.address,
  EscrowVault: await res.vault.getAddress(),
  TrustRegistry: await res.registry.getAddress(),
  OrderManager: await res.manager.getAddress(),
  constructorArgs: res.constructorArgs,
};

mkdirSync("deployments", { recursive: true });
const file = `deployments/${addresses.network}.json`;
writeFileSync(file, JSON.stringify(addresses, null, 2));
console.log(JSON.stringify(addresses, null, 2));
console.log(`\nАдреси збережено в ${file}`);

console.log("\nВерифікація в Etherscan (потрібен ETHERSCAN_API_KEY):");
console.log(`npx hardhat verify --network ${addresses.network} ${addresses.EscrowVault} ${addresses.constructorArgs.EscrowVault.join(" ")}`);
console.log(`npx hardhat verify --network ${addresses.network} ${addresses.TrustRegistry} ${addresses.constructorArgs.TrustRegistry.join(" ")}`);
console.log(`npx hardhat verify --network ${addresses.network} ${addresses.OrderManager} ${addresses.constructorArgs.OrderManager.join(" ")}`);
