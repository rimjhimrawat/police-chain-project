import { ethers } from "ethers";
import CaseRegistryABI from "../abis/CaseRegistry.json";

const CASE_REGISTRY_ADDRESS = import.meta.env.VITE_CASE_REGISTRY_ADDRESS || "";
const RPC_URL = import.meta.env.VITE_RPC_URL || "http://127.0.0.1:8545";

/**
 * Get an ethers provider (read-only)
 */
export const getProvider = () => {
  if (window.ethereum) {
    return new ethers.BrowserProvider(window.ethereum);
  }
  return new ethers.JsonRpcProvider(RPC_URL);
};

/**
 * Get a signer (requires MetaMask)
 */
export const getSigner = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed!");
  }
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider.getSigner();
};

/**
 * Get the CaseRegistry contract instance (with signer for write operations)
 */
export const getContract = async () => {
  const signer = await getSigner();
  return new ethers.Contract(CASE_REGISTRY_ADDRESS, CaseRegistryABI, signer);
};

/**
 * Get a read-only contract instance
 */
export const getReadOnlyContract = () => {
  const provider = getProvider();
  return new ethers.Contract(CASE_REGISTRY_ADDRESS, CaseRegistryABI, provider);
};

/**
 * Request MetaMask account access
 */
export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed!");
  }
  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });
  return accounts[0];
};

/**
 * Get the current connected account
 */
export const getCurrentAccount = async () => {
  if (!window.ethereum) return null;
  const accounts = await window.ethereum.request({
    method: "eth_accounts",
  });
  return accounts[0] || null;
};

/**
 * Listen for account changes
 */
export const onAccountChange = (callback) => {
  if (window.ethereum) {
    window.ethereum.on("accountsChanged", (accounts) => {
      callback(accounts[0] || null);
    });
  }
};

/**
 * Listen for chain/network changes
 */
export const onChainChange = (callback) => {
  if (window.ethereum) {
    window.ethereum.on("chainChanged", (chainId) => {
      callback(chainId);
    });
  }
};
