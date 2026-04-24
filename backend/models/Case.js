const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["theft", "assault", "fraud", "cybercrime", "missing_person", "other"],
      default: "other",
    },
    status: {
      type: String,
      enum: ["filed", "under_investigation", "resolved", "closed"],
      default: "filed",
    },
    filedBy: {
      type: String,
      required: true,
    },
    assignedOfficer: {
      type: String,
      default: null,
    },
    evidenceHash: {
      type: String,
      required: true,
    },
    evidenceHashes: {
      type: [String],
      default: [],
    },
    ipfsHash: {
      type: String,
      default: "",
    },
    blockchainTxHash: {
      type: String,
      default: "",
    },
    blockchainCaseId: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
caseSchema.index({ status: 1 });
caseSchema.index({ filedBy: 1 });
caseSchema.index({ assignedOfficer: 1 });
caseSchema.index({ blockchainCaseId: 1 });

module.exports = mongoose.model("Case", caseSchema);
