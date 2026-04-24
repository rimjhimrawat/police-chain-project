const Case = require("../models/Case");
const blockchainService = require("../services/blockchainService");
const ipfsService = require("../services/ipfsService");
const { hashData } = require("../utils/hashUtils");

const caseController = {
  // File a new case
  async fileCase(req, res) {
    try {
      const { title, description, category, evidence } = req.body;

      // Hash the evidence data for integrity
      const evidenceHash = hashData(JSON.stringify({ title, description, evidence }));

      // Upload evidence to IPFS
      let ipfsHash = "";
      if (evidence) {
        ipfsHash = await ipfsService.uploadToIPFS(evidence);
      }

      // Store on blockchain
      const blockchainTx = await blockchainService.fileCase(
        description,
        ipfsHash,
        evidenceHash
      );

      // Store in MongoDB
      const newCase = new Case({
        title,
        description,
        category,
        filedBy: req.user.id,
        evidenceHash,
        ipfsHash,
        blockchainTxHash: blockchainTx.hash,
        blockchainCaseId: blockchainTx.caseId,
      });

      await newCase.save();

      res.status(201).json({
        message: "Case filed successfully",
        case: newCase,
        blockchainTx: blockchainTx.hash,
      });
    } catch (error) {
      console.error("Error filing case:", error);
      res.status(500).json({ error: error.message });
    }
  },

  // Get all cases
  async getAllCases(req, res) {
    try {
      const mongoose = require("mongoose");
      if (mongoose.connection.readyState !== 1) {
        // DB not connected — return empty list
        return res.json({ cases: [] });
      }
      const cases = await Case.find().sort({ createdAt: -1 });
      res.json({ cases });
    } catch (error) {
      // Return empty on any DB error
      res.json({ cases: [] });
    }
  },

  // Get case by ID
  async getCaseById(req, res) {
    try {
      const caseData = await Case.findById(req.params.id);
      if (!caseData) {
        return res.status(404).json({ error: "Case not found" });
      }
      res.json({ case: caseData });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update case status
  async updateCaseStatus(req, res) {
    try {
      const { status } = req.body;
      const caseData = await Case.findById(req.params.id);

      if (!caseData) {
        return res.status(404).json({ error: "Case not found" });
      }

      // Update on blockchain
      const statusMap = {
        filed: 0,
        under_investigation: 1,
        resolved: 2,
        closed: 3,
      };

      await blockchainService.updateCaseStatus(
        caseData.blockchainCaseId,
        statusMap[status]
      );

      // Update in database
      caseData.status = status;
      await caseData.save();

      res.json({ message: "Case status updated", case: caseData });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Assign officer
  async assignOfficer(req, res) {
    try {
      const { officerId, officerWallet } = req.body;
      const caseData = await Case.findById(req.params.id);

      if (!caseData) {
        return res.status(404).json({ error: "Case not found" });
      }

      // Assign on blockchain
      await blockchainService.assignOfficer(
        caseData.blockchainCaseId,
        officerWallet
      );

      // Update in database
      caseData.assignedOfficer = officerId;
      await caseData.save();

      res.json({ message: "Officer assigned", case: caseData });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Add evidence
  async addEvidence(req, res) {
    try {
      const { evidenceData } = req.body;
      const caseData = await Case.findById(req.params.id);

      if (!caseData) {
        return res.status(404).json({ error: "Case not found" });
      }

      // Hash and upload evidence
      const newEvidenceHash = hashData(JSON.stringify(evidenceData));
      const ipfsHash = await ipfsService.uploadToIPFS(evidenceData);

      // Store on blockchain
      await blockchainService.addEvidence(
        caseData.blockchainCaseId,
        newEvidenceHash
      );

      // Update database
      caseData.evidenceHashes.push(newEvidenceHash);
      await caseData.save();

      res.json({
        message: "Evidence added",
        evidenceHash: newEvidenceHash,
        ipfsHash,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Verify case on blockchain
  async verifyCase(req, res) {
    try {
      const caseData = await Case.findById(req.params.id);
      if (!caseData) {
        return res.status(404).json({ error: "Case not found" });
      }

      const blockchainData = await blockchainService.getCase(
        caseData.blockchainCaseId
      );

      const isVerified =
        blockchainData.evidenceHash === caseData.evidenceHash;

      res.json({
        verified: isVerified,
        blockchainData,
        databaseData: caseData,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

module.exports = caseController;
