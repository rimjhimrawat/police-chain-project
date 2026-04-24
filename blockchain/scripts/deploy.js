const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying Police-Chain contracts...\n");

  // Deploy RoleManager first
  const RoleManager = await hre.ethers.getContractFactory("RoleManager");
  const roleManager = await RoleManager.deploy();
  await roleManager.waitForDeployment();
  const roleManagerAddress = await roleManager.getAddress();
  console.log(`✅ RoleManager deployed to: ${roleManagerAddress}`);

  // Deploy CaseRegistry with RoleManager address
  const CaseRegistry = await hre.ethers.getContractFactory("CaseRegistry");
  const caseRegistry = await CaseRegistry.deploy(roleManagerAddress);
  await caseRegistry.waitForDeployment();
  const caseRegistryAddress = await caseRegistry.getAddress();
  console.log(`✅ CaseRegistry deployed to: ${caseRegistryAddress}`);

  // Deploy EvidenceHashStore with RoleManager address
  const EvidenceHashStore = await hre.ethers.getContractFactory("EvidenceHashStore");
  const evidenceHashStore = await EvidenceHashStore.deploy(roleManagerAddress);
  await evidenceHashStore.waitForDeployment();
  const evidenceHashStoreAddress = await evidenceHashStore.getAddress();
  console.log(`✅ EvidenceHashStore deployed to: ${evidenceHashStoreAddress}`);

  console.log("\n📋 Deployment Summary:");
  console.log("========================");
  console.log(`RoleManager:      ${roleManagerAddress}`);
  console.log(`CaseRegistry:     ${caseRegistryAddress}`);
  console.log(`EvidenceHashStore: ${evidenceHashStoreAddress}`);
  console.log("========================\n");

  // Save deployment addresses to a file for the backend
  const fs = require("fs");
  const deploymentData = {
    network: hre.network.name,
    contracts: {
      RoleManager: roleManagerAddress,
      CaseRegistry: caseRegistryAddress,
      EvidenceHashStore: evidenceHashStoreAddress,
    },
    deployedAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    "./deployment.json",
    JSON.stringify(deploymentData, null, 2)
  );
  console.log("💾 Deployment addresses saved to deployment.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
