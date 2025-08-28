import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';

export const requestBluetoothPermissions = async () => {
  if (Platform.OS !== 'android') return true;

  const permissions =
    Platform.Version >= 31
      ? [
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        ]
      : [
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ];

  try {
    const granted = await PermissionsAndroid.requestMultiple(
      permissions.filter(Boolean) // filter out any undefined/null
    );

    const allGranted = Object.values(granted).every(
      status => status === PermissionsAndroid.RESULTS.GRANTED
    );

    return allGranted;
  } catch (err) {
    console.warn('❌ Permission error:', err);
    return false;
  }
};

export const  requestBluetoothPermissionsPopUp = async() =>{
  Alert.alert('Permission Requird',
    'Bluetooth Permission is required to shart Attendence',
    [
      { text: 'Cancel', style: 'cancel' , onPress: () => {}},
      { text: 'Open Settings', onPress: () => Linking.openSettings() }
    ]
  )
}
