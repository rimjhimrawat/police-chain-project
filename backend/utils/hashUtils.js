const crypto = require("crypto");

/**
 * Generate SHA-256 hash of given data
 * @param {string} data - Data to hash
 * @returns {string} Hex-encoded SHA-256 hash
 */
function hashData(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

/**
 * Verify data against a known hash
 * @param {string} data - Data to verify
 * @param {string} expectedHash - Expected SHA-256 hash
 * @returns {boolean} True if hash matches
 */
function verifyHash(data, expectedHash) {
  const computedHash = hashData(data);
  return computedHash === expectedHash;
}

/**
 * Generate a random hash for unique identifiers
 * @returns {string} Random hex string
 */
function generateRandomHash() {
  return crypto.randomBytes(32).toString("hex");
}

module.exports = { hashData, verifyHash, generateRandomHash };
