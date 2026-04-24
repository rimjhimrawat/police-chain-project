import React, { createContext, useState, useEffect } from "react";
import { connectWallet, getCurrentAccount, onAccountChange, onChainChange } from "../utils/web3";

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [chainId, setChainId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkConnection();
    setupListeners();
  }, []);

  const checkConnection = async () => {
    try {
      const currentAccount = await getCurrentAccount();
      if (currentAccount) {
        setAccount(currentAccount);
        setIsConnected(true);
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error);
    } finally {
      setLoading(false);
    }
  };

  const setupListeners = () => {
    onAccountChange((newAccount) => {
      if (newAccount) {
        setAccount(newAccount);
        setIsConnected(true);
      } else {
        setAccount(null);
        setIsConnected(false);
      }
    });

    onChainChange((newChainId) => {
      setChainId(newChainId);
      window.location.reload(); // Reload on chain change
    });
  };

  const connect = async () => {
    try {
      setLoading(true);
      const connectedAccount = await connectWallet();
      setAccount(connectedAccount);
      setIsConnected(true);
      return connectedAccount;
    } catch (error) {
      console.error("Error connecting wallet:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const disconnect = () => {
    setAccount(null);
    setIsConnected(false);
  };

  return (
    <WalletContext.Provider
      value={{
        account,
        isConnected,
        chainId,
        loading,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
