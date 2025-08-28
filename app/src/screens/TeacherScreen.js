// app/src/TeacherScreen.js
import { useIsFocused } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

import {
  emergencyCleanup,
  startAdvertising,
  stopAdvertising
} from '../../hooks/bluetooth/advertising';
import { isBluetoothEnabled, promptToEnableBluetooth } from '../../hooks/bluetooth/checkBluetoothStatus';
import { requestBluetoothPermissions } from '../../hooks/bluetooth/requestPermissions';
import { generateServiceUUID } from '../../hooks/IDGenerator';

const TeacherScreen =() => {
  const [isAdvertising, setIsAdvertising] = useState(false);
  const [currentToken, setCurrentToken] = useState(null);
  const [status, setStatus] = useState('Ready to start attendance');
  const isFocused = useIsFocused();
const SERVICE_UUID = '12345678-1234-1234-1234-123456789012';

  //   // App state change handler
  //   const handleAppStateChange = (nextAppState) => {
  //     console.log(`📱 TeacherScreen - App state: ${nextAppState}`);
      
  //     if (nextAppState === 'background') {
  //       console.log('📱 App backgrounded - keeping session active');
  //       if (isAdvertising) {
  //         setStatus(`Background mode: ${currentToken}`);
  //       }
  //     } else if (nextAppState === 'active' && isFocused) {
  //       console.log('📱 App foregrounded');
  //       // Refresh status when app comes back to foreground
  //       const currentStatus = getAdvertisingStatus();
  //       if (currentStatus.isAdvertising) {
  //         setIsAdvertising(true);
  //         setCurrentToken(currentStatus.token);
  //         setStatus(`Broadcasting: ${currentStatus.token}`);
  //       } else {
  //         setIsAdvertising(false);
  //         setCurrentToken(null);
  //         setStatus('Ready to start attendance');
  //       }
  //     }
  //   };

  //   const subscription = AppState.addEventListener('change', handleAppStateChange);
    
  //   return () => {
  //     subscription?.remove();
  //     // Emergency cleanup when component unmounts completely
  //     emergencyCleanup();
  //   };
  // }, [isAdvertising, currentToken, isFocused]);

  const handleStartAttendance = async () => {
    try {
      setStatus('Checking permissions...');
      
      const hasPermission = await requestBluetoothPermissions();
      if (!hasPermission) {
        setStatus('Permission denied');
        Alert.alert('Permission Required', 'Bluetooth permissions are required.');
        return;
      }
      
      setStatus('Checking Bluetooth status...');
      const bluetoothOn = await isBluetoothEnabled();
      if (!bluetoothOn) {
        setStatus('Bluetooth is off');
        Alert.alert('Bluetooth Required', 'Please turn on Bluetooth to start attendance.', [
          { 
            text: 'Turn On Bluetooth', 
            onPress: async () => {
              await promptToEnableBluetooth();
              setTimeout(async () => {
                const isNowOn = await isBluetoothEnabled();
                if (isNowOn) handleStartAttendance();
              }, 2000);
            }
          },
          { text: 'Cancel', style: 'cancel' }
        ]);
        return;
      }

      setStatus('Starting attendance session...');
      const id =await generateServiceUUID("MR. Prashant Yelurkar" , "BT-AIDSA" , 'CC')
      const result = await startAdvertising({id:id , token:"AIDS"});
      
      if (result.success) {
        setIsAdvertising(true);
        setCurrentToken(result.token);
        setStatus(`Broadcasting: ${result.token}`);
        
        Alert.alert(
          '✅ Attendance Session Started!',
          `Session Token: ${result.token}\n\nStudents can now scan for attendance.\n\nSession will auto-stop after 30 minutes.`
        );
      } else {
        throw new Error(result.error || 'Failed to start advertising');
      }

    } catch (error) {
      console.error('❌ Failed to start attendance:', error);
      setStatus('Failed to start');
      await emergencyCleanup();
      setIsAdvertising(false);
      setCurrentToken(null);
      
      Alert.alert('Error', `Failed to start attendance session:\n${error.message}`);
    }
  };

  const handleStopAttendance = async () => {
    try {
      setStatus('Stopping attendance...');
      
      const result = await stopAdvertising();
      
      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus('Attendance session stopped');
      
      Alert.alert('✅ Session Stopped', 'The attendance session has been ended.');
      
    } catch (error) {
      console.error('❌ Error stopping attendance:', error);
      await emergencyCleanup();
      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus('Stopped with cleanup');
    }
  };

  const handleForceReset = async () => {
    try {
      setStatus('Resetting...');
      await emergencyCleanup();
      
      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus('Reset complete - ready to start');
      
      Alert.alert('✅ Reset Complete', 'All sessions have been reset.');
    } catch (error) {
      console.error('❌ Force reset error:', error);
      setStatus('Reset completed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👨‍🏫 Teacher Attendance</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>{status}</Text>
        {isFocused ? (
          <Text style={styles.focusIndicator}>🟢 Screen Active</Text>
        ) : (
          <Text style={styles.focusIndicator}>🟡 Screen Inactive</Text>
        )}
      </View>

      {currentToken && (
        <View style={styles.tokenContainer}>
          <Text style={styles.tokenLabel}>Session Token:</Text>
          <Text style={styles.tokenText}>{currentToken}</Text>
          <Text style={styles.tokenSubtext}>
            {isAdvertising ? '📡 Broadcasting...' : '⏸️ Paused'}
          </Text>
          <Text style={styles.tokenHelp}>
            Service: {SERVICE_UUID.substring(0, 8)}...
          </Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={isAdvertising ? '🟢 Session Active' : '▶️ Start Attendance'}
          onPress={handleStartAttendance}
          disabled={isAdvertising}
          color={isAdvertising ? '#28a745' : '#007bff'}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="⏹️ Stop Session"
          onPress={handleStopAttendance}
          disabled={!isAdvertising}
          color="#dc3545"
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="🔄 Force Reset"
          onPress={handleForceReset}
          color="#6c757d"
        />
      </View>

      <View style={styles.debugContainer}>
        <Text style={styles.debugText}>
          Debug: {isAdvertising ? 'Advertising' : 'Not advertising'} | 
          Token: {currentToken || 'None'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#343a40',
  },
  statusContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  focusIndicator: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
    fontWeight: 'bold',
  },
  tokenContainer: {
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  tokenLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#155724',
  },
  tokenText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28a745',
    letterSpacing: 2,
    marginVertical: 5,
  },
  tokenSubtext: {
    fontSize: 12,
    color: '#155724',
  },
  tokenHelp: {
    fontSize: 10,
    color: '#6c757d',
    marginTop: 5,
  },
  buttonContainer: {
    marginVertical: 8,
  },
  debugContainer: {
    backgroundColor: '#e9ecef',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  debugText: {
    fontSize: 10,
    color: '#6c757d',
    textAlign: 'center',
  },
});

export default TeacherScreen;