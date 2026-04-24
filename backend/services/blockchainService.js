const { ethers } = require("ethers");
const CaseRegistryABI = require("../../frontend/src/abis/CaseRegistry.json");
require("dotenv").config({ path: "../../.env" });

class BlockchainService {
  constructor() {
    this.provider = new ethers.JsonRpcProvider(
      process.env.RPC_URL || "http://127.0.0.1:8545"
    );
    this.wallet = new ethers.Wallet(
      process.env.PRIVATE_KEY || "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
      this.provider
    );
    this.caseRegistryAddress = process.env.CASE_REGISTRY_ADDRESS || "";
    this.contract = null;
  }

  getContract() {
    if (!this.contract && this.caseRegistryAddress) {
      this.contract = new ethers.Contract(
        this.caseRegistryAddress,
        CaseRegistryABI,
        this.wallet
      );
    }
    return this.contract;
  }

  async fileCase(description, ipfsHash, evidenceHash) {
    try {
      const contract = this.getContract();
      if (!contract) throw new Error("Contract not initialized");

      const tx = await contract.fileCase(description, ipfsHash, evidenceHash);
      const receipt = await tx.wait();

      // Extract caseId from event
      const event = receipt.logs.find((log) => {
        try {
          return contract.interface.parseLog(log)?.name === "CaseFiled";
        } catch {
          return false;
        }
      });

      const parsedEvent = contract.interface.parseLog(event);
      const caseId = parsedEvent.args.caseId.toString();

      return { hash: receipt.hash, caseId };
    } catch (error) {
      console.error("Blockchain fileCase error:", error);
      throw error;
    }
  }

  async updateCaseStatus(caseId, status) {
    try {
      const contract = this.getContract();
      if (!contract) throw new Error("Contract not initialized");

      const tx = await contract.updateCaseStatus(caseId, status);
      await tx.wait();
      return tx.hash;
    } catch (error) {
      console.error("Blockchain updateCaseStatus error:", error);
      throw error;
    }
  }

  async assignOfficer(caseId, officerAddress) {
    try {
      const contract = this.getContract();
      if (!contract) throw new Error("Contract not initialized");

      const tx = await contract.assignOfficer(caseId, officerAddress);
      await tx.wait();
      return tx.hash;
    } catch (error) {
      console.error("Blockchain assignOfficer error:", error);
      throw error;
    }
  }

  async addEvidence(caseId, evidenceHash) {
    try {
      const contract = this.getContract();
      if (!contract) throw new Error("Contract not initialized");

      const tx = await contract.addEvidence(caseId, evidenceHash);
      await tx.wait();
      return tx.hash;
    } catch (error) {
      console.error("Blockchain addEvidence error:", error);
      throw error;
    }
  }

  async getCase(caseId) {
    try {
      const contract = this.getContract();
      if (!contract) throw new Error("Contract not initialized");

      const caseData = await contract.getCase(caseId);
      return {
        caseId: caseData.caseId.toString(),
        description: caseData.description,
        ipfsHash: caseData.ipfsHash,
        filedBy: caseData.filedBy,
        assignedOfficer: caseData.assignedOfficer,
        status: Number(caseData.status),
        timestamp: Number(caseData.timestamp),
        evidenceHash: caseData.evidenceHash,
      };
    } catch (error) {
      console.error("Blockchain getCase error:", error);
      throw error;
    }
  }
}

module.exports = new BlockchainService();
