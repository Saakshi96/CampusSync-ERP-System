// hooks/bluetooth/checkBluetoothStatus.js
import { Platform } from 'react-native';
import { BleManager } from 'react-native-ble-plx';

let manager = null;

if (Platform.OS === "android" || Platform.OS === "ios") {
  manager = new BleManager();
} else {
  console.log("⚠️ BLE not supported on Web");
}

export const isBluetoothEnabled = async () => {
  try {
    const state = await manager.state();
    console.log('📡 Current Bluetooth state:', state);
    return state === 'PoweredOn';
  } catch (error) {
    console.error('❌ Error checking Bluetooth state:', error);
    return false;
  }
};

export const getBluetoothState = async () => {
  try {
    const state = await manager.state();
    return {
      state,
      isEnabled: state === 'PoweredOn',
      message: getStateMessage(state)
    };
  } catch (error) {
    return {
      state: 'Unknown',
      isEnabled: false,
      message: 'Cannot determine Bluetooth status'
    };
  }
};

const getStateMessage = (state) => {
  switch (state) {
    case 'PoweredOn': return 'Bluetooth is ready';
    case 'PoweredOff': return 'Bluetooth is turned off';
    case 'Unauthorized': return 'Bluetooth permission denied';
    case 'Unsupported': return 'Bluetooth not supported on this device';
    case 'Resetting': return 'Bluetooth is resetting';
    default: return `Bluetooth state: ${state}`;
  }
};

export const promptToEnableBluetooth = async () => {
  try {
    console.log('🔵 Attempting to enable Bluetooth...');
    
    if (Platform.OS === 'android') {
      // Try to enable Bluetooth on Android
      await manager.enable();
      
      // Wait a moment for the change to take effect
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if it's actually enabled now
      const isNowEnabled = await isBluetoothEnabled();
      console.log('📡 Bluetooth enable result:', isNowEnabled);
      
      return isNowEnabled;
    } else {
      // On iOS, we can only prompt the user to go to settings
      console.log('📱 iOS: User must manually enable Bluetooth in Settings');
      return false;
    }
  } catch (error) {
    console.error('❌ Error enabling Bluetooth:', error);
    return false;
  }
};

// Wait for Bluetooth to be ready with timeout
export const waitForBluetoothReady = async (timeoutMs = 10000) => {
  return new Promise((resolve) => {
    let attempts = 0;
    const maxAttempts = timeoutMs / 500;
    
    const checkInterval = setInterval(async () => {
      attempts++;
      
      try {
        const isReady = await isBluetoothEnabled();
        
        if (isReady) {
          clearInterval(checkInterval);
          resolve(true);
          return;
        }
        
        if (attempts >= maxAttempts) {
          clearInterval(checkInterval);
          resolve(false);
          return;
        }
        
        console.log(`📡 Waiting for Bluetooth... attempt ${attempts}/${maxAttempts}`);
      } catch (error) {
        console.warn('Warning during Bluetooth wait:', error);
        if (attempts >= maxAttempts) {
          clearInterval(checkInterval);
          resolve(false);
        }
      }
    }, 500);
  });
};