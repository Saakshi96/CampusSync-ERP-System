// app/hooks/bluetooth/debugUtils.js
import { NativeEventEmitter, NativeModules } from 'react-native';
import BleAdvertiser from 'react-native-ble-advertiser';

const eventEmitter = new NativeEventEmitter(NativeModules.BLEAdvertiser);

let debugListener = null;
let allDevicesListener = null;

// Enhanced device logging
export const startDeviceLogging = () => {
  if (debugListener) {
    debugListener.remove();
  }

  debugListener = eventEmitter.addListener('onDeviceFound', (deviceData) => {
    console.log('📱 ALL DEVICES FOUND:');
    console.log('  Device ID:', deviceData.deviceId || deviceData.deviceAddress);
    console.log('  Local Name:', deviceData.localName || 'No name');
    console.log('  RSSI:', deviceData.rssi);
    console.log('  Service UUIDs:', deviceData.serviceUuids || 'None');
    console.log('  Manufacturer Data:', deviceData.manufacturerData || 'None');
    console.log('  Advertisement Data:', deviceData.serviceData || 'None');
    console.log('  TX Power:', deviceData.txPowerLevel || 'Unknown');
    console.log('  Is Connectable:', deviceData.isConnectable);
    console.log('  ----------------');
  });

  console.log('🔍 Device logging started');
};

export const stopDeviceLogging = () => {
  if (debugListener) {
    debugListener.remove();
    debugListener = null;
    console.log('🔍 Device logging stopped');
  }
};

// Test advertising visibility
export const testAdvertisingVisibility = async () => {
  try {
    console.log('🧪 Testing advertising visibility...');
    
    // Start a test scan to see our own advertisement
    const testListener = eventEmitter.addListener('onDeviceFound', (deviceData) => {
      if (deviceData.localName && deviceData.localName.startsWith('ATT_')) {
        console.log('✅ FOUND OWN ADVERTISEMENT:');
        console.log('  Local Name:', deviceData.localName);
        console.log('  Service UUIDs:', deviceData.serviceUuids);
        console.log('  RSSI:', deviceData.rssi);
      }
    });

    await BleAdvertiser.scan([], { scanMode: 'lowLatency' });
    
    // Stop test scan after 5 seconds
    setTimeout(async () => {
      await BleAdvertiser.stopScan();
      testListener.remove();
      console.log('🧪 Test scan completed');
    }, 5000);

  } catch (error) {
    console.error('❌ Test advertising error:', error);
  }
};

// Comprehensive device scanner for debugging
export const scanAllDevices = async (durationMs = 10000) => {
  try {
    console.log('🔍 Starting comprehensive device scan...');
    
    const foundDevices = new Map();
    
    const allDevicesListener = eventEmitter.addListener('onDeviceFound', (deviceData) => {
      const deviceKey = deviceData.deviceId || deviceData.deviceAddress || 'unknown';
      
      if (!foundDevices.has(deviceKey)) {
        foundDevices.set(deviceKey, {
          ...deviceData,
          firstSeen: Date.now(),
          count: 1
        });
        
        console.log(`🆕 NEW DEVICE: ${deviceData.localName || 'Unnamed'} (${deviceKey})`);
      } else {
        const existing = foundDevices.get(deviceKey);
        existing.count++;
        foundDevices.set(deviceKey, { ...existing, ...deviceData });
      }
    });

    await BleAdvertiser.scan([], { 
      scanMode: 'lowLatency',
      reportDelay: 0 
    });

    setTimeout(async () => {
      await BleAdvertiser.stopScan();
      allDevicesListener.remove();
      
      console.log('📊 SCAN SUMMARY:');
      console.log(`Total devices found: ${foundDevices.size}`);
      
      foundDevices.forEach((device, key) => {
        console.log(`📱 ${device.localName || 'Unnamed'}: seen ${device.count} times, RSSI: ${device.rssi}`);
        if (device.localName && device.localName.includes('ATT_')) {
          console.log('  ⭐ ATTENDANCE DEVICE DETECTED!');
        }
      });
      
    }, durationMs);

  } catch (error) {
    console.error('❌ Comprehensive scan error:', error);
  }
};

// Check if device supports BLE advertising
export const checkBLECapabilities = async () => {
  try {
    console.log('🔧 Checking BLE capabilities...');
    
    const isSupported = await BleAdvertiser.isSupported();
    console.log('📡 BLE Advertising supported:', isSupported);
    
    // Try to get more info about the device
    const deviceInfo = {
      advertisingSupported: isSupported,
      timestamp: new Date().toISOString(),
    };
    
    console.log('📋 Device BLE Info:', deviceInfo);
    return deviceInfo;
    
  } catch (error) {
    console.error('❌ BLE capability check error:', error);
    return { error: error.message };
  }
};