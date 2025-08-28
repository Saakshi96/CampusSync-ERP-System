// app/hooks/bluetooth/scanner.js
import { AppState, NativeEventEmitter, NativeModules } from 'react-native';
import BleAdvertiser from 'react-native-ble-advertiser';

let SERVICE_UUID = null;
let isScanning = false;
let scanTimeout = null;
let scanCallback = null;
let deviceFoundListener = null;
let appStateSubscription = null;

const eventEmitter = new NativeEventEmitter(NativeModules.BLEAdvertiser);



const forceStopScanning = async () => {
  try {
    console.log('🛑 Force stopping scanner...');

    if (scanTimeout) {
      clearTimeout(scanTimeout);
      scanTimeout = null;
    }

    if (deviceFoundListener) {
      deviceFoundListener.remove();
      deviceFoundListener = null;
    }

    if (appStateSubscription) {
      appStateSubscription.remove();
      appStateSubscription = null;
    }

    scanCallback = null;

    try {
      await BleAdvertiser.stopScan();
      console.log('✅ Scan stopped successfully');
    } catch (e) {
      console.warn('⚠️ Stop scan warning:', e.message);
    }

    isScanning = false;
    await new Promise(resolve => setTimeout(resolve, 300));
  } catch (error) {
    console.error('❌ Scanner cleanup error:', error);
    isScanning = false;
  }
};

const handleAppStateChange = async (nextAppState) => {
  console.log(`📱 Scanner - App state changed to: ${nextAppState}`);

  if (nextAppState === 'background' || nextAppState === 'inactive') {
    console.log('🔄 App going to background - stopping scan...');
    await forceStopScanning();
  } else if (nextAppState === 'active') {
    console.log('🔄 App returning to foreground');
    // Don't auto-restart scanning, let user decide
  }
};

const processDeviceData = (deviceData) => {
  try {
    
    console.log('📱 Device found:', {
      deviceId: deviceData.deviceAddress,
      serviceUuids: deviceData.serviceUuids,
      rssi: deviceData.rssi,
      manufData: deviceData.manufData,
      companyId: deviceData.companyId,
      txPower: deviceData.txPower

    });

    let token = null;
    let isAttendanceDevice = false;


    // Check if device is advertising our service UUID
    const hasOurService = deviceData.serviceUuids &&
      deviceData.serviceUuids.some(uuid =>
        uuid.toLowerCase() === SERVICE_UUID.toLowerCase()
      );

    // Also check manufacturer data for our company ID
    const hasOurManufacturer = deviceData.manufData &&
      (deviceData.companyId == '89'||  // 0x0059 = 89
        deviceData.companyId =='0x0059');
      console.log(hasOurService , hasOurManufacturer);
      
    if (hasOurService || hasOurManufacturer) {
      isAttendanceDevice = true;
      console.log('🎯 Found attendance device!');
    }


    if (deviceData.manufData) {
      try {
        const mfgData = deviceData.manufData;
        if (mfgData && Array.isArray(mfgData)) {
          const tokenFromMfg = new TextDecoder().decode(new Uint8Array(mfgData));
          if (/^[A-Za-z0-9]{3,6}$/.test(tokenFromMfg)) {
            token = tokenFromMfg.toUpperCase();
          }
        }
      } catch (e) {
        console.warn('⚠️ Could not decode manufacturer data:', e.message);
      }
    }

    console.log(`🔍 Processed device - isAttendanceDevice: ${isAttendanceDevice}, token: ${token}`);

    if (token && isAttendanceDevice && scanCallback && isScanning) {
      console.log(`✅ Valid attendance token found: ${token}`);

      const teacherInfo = {
        deviceId: deviceData.deviceId || deviceData.deviceAddress || 'unknown',
        rssi: deviceData.rssi || -999,
        timestamp: Date.now(),
        localName: deviceData.localName,
      };

      scanCallback(token, teacherInfo);
    }
  } catch (error) {
    console.error('❌ Error processing device:', error);
  }
};

export const scanForAttendanceToken = async (onTokenFound, serviceId, timeoutMs = 30000) => {
  try {
    SERVICE_UUID =serviceId;
    console.log('🚀 Starting attendance token scan...');
    
    if (isScanning) {
      console.log('⚠️ Already scanning, cleaning up first...');
      await forceStopScanning();
    }

    scanCallback = onTokenFound;
    isScanning = true;

    // Set up app state monitoring
    appStateSubscription = AppState.addEventListener('change', handleAppStateChange);

    console.log('🔍 Setting up device listener...');
    BleAdvertiser.setCompanyId(0x0059);
    deviceFoundListener = eventEmitter.addListener('onDeviceFound', processDeviceData);
    
    // ✅ Use integer scanMode, not string
    const scanOptions = {
      scanMode: 2,  // 2 = SCAN_MODE_LOW_LATENCY
      reportDelay: 0,
    };
    
    console.log('📡 Starting BLE scan with options:', scanOptions);
    await BleAdvertiser.scan([], scanOptions);

    console.log('✅ Scan started successfully');

    if (timeoutMs > 0) {
      scanTimeout = setTimeout(async () => {
        console.log('⏰ Scan timeout reached, stopping...');
        await stopScanning();
      }, timeoutMs);
    }

    return { success: true, message: 'Scan started successfully' };

  } catch (error) {
    console.error('❌ Failed to start scan:', error);
    await forceStopScanning();
    return { success: false, error: error.message || 'Failed to start scanning' };
  }
};


export const stopScanning = async () => {
  try {
    console.log('🛑 Stopping scanner...');
    if (!isScanning) {
      console.log('ℹ️ Not currently scanning');
      return true;
    }

    await forceStopScanning();
    console.log('✅ Scanner stopped successfully');
    return true;
  } catch (error) {
    console.error('❌ Error stopping scan:', error);
    return false;
  }
};

export const cleanupScanner = async () => {
  console.log('🧹 Cleaning up scanner...');
  await forceStopScanning();
};