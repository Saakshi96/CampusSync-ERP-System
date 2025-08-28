// app/hooks/bluetooth/advertising.js
import { AppState, Platform } from 'react-native';
import BleAdvertiser from 'react-native-ble-advertiser';
import { BleManager } from 'react-native-ble-plx';
let bleManager = null;



if (Platform.OS === "android" || Platform.OS === "ios") {
  bleManager = new BleManager();
} else {
  console.log("⚠️ BLE not supported on Web");
}

let SERVICE_UUID = null;

let isAdvertising = false;
let currentToken = null;
let advertisingTimeout = null;
let appStateSubscription = null;

const generateToken = () => {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
};

const forceCleanState = async () => {
  try {
    if (advertisingTimeout) {
      clearTimeout(advertisingTimeout);
      advertisingTimeout = null;
    }

    // Remove app state listener
    if (appStateSubscription) {
      appStateSubscription.remove();
      appStateSubscription = null;
    }

    try {
      await BleAdvertiser.stopBroadcast();
      console.log('✅ Broadcast stopped successfully');
    } catch (e) {
      console.warn('⚠️ Stop broadcast warning:', e.message);
    }

    isAdvertising = false;
    currentToken = null;
    
    await new Promise(resolve => setTimeout(resolve, 300));
  } catch (error) {
    console.error('❌ Cleanup error:', error);
    isAdvertising = false;
    currentToken = null;
  }
};

const handleAppStateChange = async (nextAppState) => {
  console.log(`📱 App state changed to: ${nextAppState}`);
  
  if (nextAppState === 'background' || nextAppState === 'inactive') {
    console.log('🔄 App going to background - maintaining advertising...');
    // Keep advertising in background for iOS, but log it
    if (isAdvertising) {
      console.log(`📡 Still advertising token: ${currentToken} in background`);
    }
  } else if (nextAppState === 'active') {
    console.log('🔄 App returning to foreground');
    // Verify advertising is still working
    if (isAdvertising && currentToken) {
      console.log(`📡 Verifying advertising for token: ${currentToken}`);
      // Could add a verification check here if needed
    }
  }
};

const checkBluetoothReadiness = async () => {
  try {
    const state = await bleManager.state();
    console.log(`🔵 Bluetooth state: ${state}`);
    
    if (state !== 'PoweredOn') {
      throw new Error(`Bluetooth is not ready. Current state: ${state}`);
    }
    await new Promise(resolve => setTimeout(resolve, 300));
    return true;
  } catch (error) {
    console.error('❌ Bluetooth readiness check failed:', error);
    throw error;
  }
};

export const startAdvertising = async ({id , token}) => {
  try {
    
    console.log('🚀 Starting advertising...');
    SERVICE_UUID = id;
    currentToken = token
    if (isAdvertising) {
      console.log('⚠️ Already advertising, cleaning up first...');
      await forceCleanState();
    }

    await checkBluetoothReadiness();

    // currentToken = generateToken();
    console.log('🎯 Generated token:', currentToken);

    // Set up app state monitoring
    appStateSubscription = AppState.addEventListener('change', handleAppStateChange);

    BleAdvertiser.setCompanyId(0x0059);

  const advertisingData = {
    includeDeviceName: false,
    // localName: `BT_AIDSA_CC_${currentToken}`, 
    includeTxPowerLevel: false,
    manufacturerId: 0x0059,
    includeManufacturerData: false,
  };

  console.log('📡 Broadcasting with data:', advertisingData);

  await BleAdvertiser.broadcast(
    SERVICE_UUID,
    Array.from(new TextEncoder().encode(currentToken)), // Service data
    advertisingData
  );

    await new Promise(resolve => setTimeout(resolve, 500));
    
    isAdvertising = true;
    console.log(`✅ BLE advertising started successfully with token: ${currentToken}`);
    console.log(`📡 Broadcasting service UUID: ${SERVICE_UUID}`);
    console.log(`📱 Local name: ATT_${currentToken}`);

    // Auto-stop after 30 minutes
    // advertisingTimeout = setTimeout(async () => {
    //   console.log('⏰ Auto-stopping advertising after 30 minutes');
    //   await stopAdvertising();
    // }, 30 * 60 * 1000);
    
    
    return {
      success: true,
      token: currentToken,
      message: 'Attendance session started successfully'
    };

  } catch (error) {
    console.error('❌ Failed to start advertising:', error);
    await forceCleanState();
    
    let userMessage = 'Failed to start attendance session.';
    if (error.message.includes('Bluetooth')) {
      userMessage = 'Please turn on Bluetooth and try again.';
    } else if (error.message.includes('permission')) {
      userMessage = 'Bluetooth permissions are required.';
    }

    return {
      success: false,
      error: userMessage,
    };
  }
};

export const stopAdvertising = async () => {
  try {
    console.log('🛑 Stopping advertising...');
    if (!isAdvertising) {
      console.log('ℹ️ Not currently advertising');
      return true;
    }
    
    await forceCleanState();
    console.log('✅ Advertising stopped successfully');
    return true;
  } catch (error) {
    console.error('❌ Error stopping advertising:', error);
    isAdvertising = false;
    currentToken = null;
    return false;
  }
};

export const getAdvertisingStatus = () => {
  const status = {
    isAdvertising,
    token: currentToken,
  };
  console.log('📊 Current advertising status:', status);
  return status;
};

export const emergencyCleanup = async () => {
  console.log('🚨 Emergency cleanup initiated');
  await forceCleanState();
};