const axios = require("axios");

class IPFSService {
  constructor() {
    // Using Pinata as IPFS pinning service
    this.pinataApiKey = process.env.PINATA_API_KEY || "";
    this.pinataSecretKey = process.env.PINATA_SECRET_KEY || "";
    this.pinataBaseUrl = "https://api.pinata.cloud";
  }

  async uploadToIPFS(data) {
    try {
      if (!this.pinataApiKey || !this.pinataSecretKey) {
        console.warn("IPFS keys not configured, returning mock hash");
        return "QmMockIPFSHash_" + Date.now();
      }

      const response = await axios.post(
        `${this.pinataBaseUrl}/pinning/pinJSONToIPFS`,
        {
          pinataContent: data,
          pinataMetadata: {
            name: `police-chain-evidence-${Date.now()}`,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
            pinata_api_key: this.pinataApiKey,
            pinata_secret_api_key: this.pinataSecretKey,
          },
        }
      );

      return response.data.IpfsHash;
    } catch (error) {
      console.error("IPFS upload error:", error.message);
      throw new Error("Failed to upload to IPFS");
    }
  }

  async getFromIPFS(ipfsHash) {
    try {
      const response = await axios.get(
        `https://gateway.pinata.cloud/ipfs/${ipfsHash}`
      );
      return response.data;
    } catch (error) {
      console.error("IPFS retrieval error:", error.message);
      throw new Error("Failed to retrieve from IPFS");
    }
  }

  async unpinFromIPFS(ipfsHash) {
    try {
      await axios.delete(
        `${this.pinataBaseUrl}/pinning/unpin/${ipfsHash}`,
        {
          headers: {
            pinata_api_key: this.pinataApiKey,
            pinata_secret_api_key: this.pinataSecretKey,
          },
        }
      );
      return true;
    } catch (error) {
      console.error("IPFS unpin error:", error.message);
      throw new Error("Failed to unpin from IPFS");
    }
  }
}

module.exports = new IPFSService();
