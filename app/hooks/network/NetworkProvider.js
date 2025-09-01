import NetInfo from "@react-native-community/netinfo";
import { createContext, useContext, useEffect, useState } from "react";

const NetworkContext = createContext(null);

export const NetworkProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isChecking, setIsChecking] = useState(true); 

  useEffect(() => {
    NetInfo.fetch().then(state => {
      if (state.isInternetReachable !== null) {
        setIsConnected(state.isInternetReachable);
      } else {
        setIsConnected(state.isConnected);
      }
      setIsChecking(false); 
    });


    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isInternetReachable !== null) {
        setIsConnected(state.isInternetReachable);
      } else {
        setIsConnected(state.isConnected);
      }
      setIsChecking(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <NetworkContext.Provider value={{ isConnected, isChecking }}>
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetwork = () => useContext(NetworkContext);
