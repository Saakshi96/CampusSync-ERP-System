import NetInfo from "@react-native-community/netinfo";
import { createContext, useContext, useEffect, useState } from "react";

const NetworkContext = createContext(null);

export const NetworkProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      // Prefer isInternetReachable when available
      if (state.isInternetReachable !== null) {
        setIsConnected(state.isInternetReachable);
      } else {
        // fallback if isInternetReachable is not yet resolved
        setIsConnected(state.isConnected);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <NetworkContext.Provider value={{ isConnected }}>
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetwork = () => useContext(NetworkContext);
