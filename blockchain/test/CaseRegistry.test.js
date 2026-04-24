const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CaseRegistry", function () {
  let roleManager, caseRegistry;
  let admin, officer, citizen;

  beforeEach(async function () {
    [admin, officer, citizen] = await ethers.getSigners();

    // Deploy RoleManager
    const RoleManager = await ethers.getContractFactory("RoleManager");
    roleManager = await RoleManager.deploy();
    await roleManager.waitForDeployment();

    // Assign officer role
    await roleManager.assignRole(officer.address, 2); // Role.Officer

    // Deploy CaseRegistry
    const CaseRegistry = await ethers.getContractFactory("CaseRegistry");
    caseRegistry = await CaseRegistry.deploy(await roleManager.getAddress());
    await caseRegistry.waitForDeployment();
  });

  describe("Filing Cases", function () {
    it("should allow anyone to file a case", async function () {
      const tx = await caseRegistry
        .connect(citizen)
        .fileCase("Theft report", "QmIPFSHash123", "SHA256_HASH_123");

      await expect(tx).to.emit(caseRegistry, "CaseFiled");

      const caseData = await caseRegistry.getCase(1);
      expect(caseData.description).to.equal("Theft report");
      expect(caseData.filedBy).to.equal(citizen.address);
      expect(caseData.status).to.equal(0); // CaseStatus.Filed
    });

    it("should increment case count", async function () {
      await caseRegistry.connect(citizen).fileCase("Case 1", "hash1", "ehash1");
      await caseRegistry.connect(citizen).fileCase("Case 2", "hash2", "ehash2");
      expect(await caseRegistry.caseCount()).to.equal(2);
    });
  });

  describe("Updating Cases", function () {
    beforeEach(async function () {
      await caseRegistry.connect(citizen).fileCase("Test case", "ipfsHash", "evidenceHash");
    });

    it("should allow officer to update case status", async function () {
      await caseRegistry.connect(officer).updateCaseStatus(1, 1); // UnderInvestigation
      const caseData = await caseRegistry.getCase(1);
      expect(caseData.status).to.equal(1);
    });

    it("should allow admin to update case status", async function () {
      await caseRegistry.connect(admin).updateCaseStatus(1, 2); // Resolved
      const caseData = await caseRegistry.getCase(1);
      expect(caseData.status).to.equal(2);
    });

    it("should reject unauthorized status update", async function () {
      await expect(
        caseRegistry.connect(citizen).updateCaseStatus(1, 1)
      ).to.be.revertedWith("Not authorized");
    });
  });

  describe("Assigning Officers", function () {
    beforeEach(async function () {
      await caseRegistry.connect(citizen).fileCase("Test case", "ipfsHash", "evidenceHash");
    });

    it("should allow admin to assign officer", async function () {
      await caseRegistry.connect(admin).assignOfficer(1, officer.address);
      const caseData = await caseRegistry.getCase(1);
      expect(caseData.assignedOfficer).to.equal(officer.address);
    });

    it("should reject non-admin assigning officer", async function () {
      await expect(
        caseRegistry.connect(citizen).assignOfficer(1, officer.address)
      ).to.be.revertedWith("Admin only");
    });
  });

  describe("Evidence Management", function () {
    beforeEach(async function () {
      await caseRegistry.connect(citizen).fileCase("Test case", "ipfsHash", "evidenceHash");
    });

    it("should allow officer to add evidence", async function () {
      await caseRegistry.connect(officer).addEvidence(1, "new_evidence_hash");
      const evidences = await caseRegistry.getCaseEvidence(1);
      expect(evidences.length).to.equal(1);
      expect(evidences[0]).to.equal("new_evidence_hash");
    });

    it("should reject unauthorized evidence addition", async function () {
      await expect(
        caseRegistry.connect(citizen).addEvidence(1, "hash")
      ).to.be.revertedWith("Not authorized");
    });
  });
});
