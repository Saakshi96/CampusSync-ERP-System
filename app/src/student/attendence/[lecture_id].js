// app/src/StudentScreen.js
import {
  isBluetoothEnabled,
  promptToEnableBluetooth,
} from "@hooks/bluetooth/checkBluetoothStatus";
import { requestBluetoothPermissions } from "@hooks/bluetooth/requestPermissions";
import { scanForAttendanceToken, stopScanning } from "@hooks/bluetooth/scanner";
import { generateServiceUUID } from "@hooks/IDGenerator";
import { useIsFocused } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import DeviceInfo from "react-native-device-info";
import { markStudentAttAPI } from "../../../Actions/Controllers/verificationController";
import MainLayout from "../../../Components/Layouts/MainLayout";
const StudentScreen = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [foundToken, setFoundToken] = useState(null);
  const [status, setStatus] = useState("Ready to scan for attendance");
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const isFocused = useIsFocused();
  const SERVICE_UUID = "12345678-1234-5678-1234-56789abcdef0";
  const { lecture_id } = useLocalSearchParams();
  useEffect(() => {
    let interval;
    if (isScanning) {
      interval = setInterval(() => {
        setScanProgress((prev) => (prev + 1) % 4);
      }, 500);
    } else {
      setScanProgress(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isScanning]);

  const handleMarkAttendance = async () => {
    try {
      setStatus("Checking permissions...");

      const hasPermission = await requestBluetoothPermissions();
      if (!hasPermission) {
        setStatus("Permission denied");
        Alert.alert(
          "Permission Required",
          "Bluetooth permissions are required to scan for attendance."
        );
        return;
      }

      setStatus("Checking Bluetooth status...");
      const bluetoothOn = await isBluetoothEnabled();
      if (!bluetoothOn) {
        setStatus("Bluetooth is off");
        Alert.alert(
          "Bluetooth Required",
          "Please turn on Bluetooth to scan for attendance.",
          [
            {
              text: "Turn On Bluetooth",
              onPress: async () => {
                await promptToEnableBluetooth();
                setTimeout(async () => {
                  const isNowOn = await isBluetoothEnabled();
                  if (isNowOn) handleMarkAttendance();
                }, 2000);
              },
            },
            { text: "Cancel", style: "cancel" },
          ]
        );
        return;
      }

      setStatus("Scanning for attendance tokens...");
      setIsScanning(true);
      setFoundToken(null);
      setAttendanceMarked(false);
      setScanProgress(0);

      console.log("🔍 Starting scan for attendance tokens...");
      const id = await generateServiceUUID(
        "MR. Prashant Yelurkar",
        "BT-AIDSA",
        "CC"
      );
      const result = await scanForAttendanceToken(
        (token, teacherInfo) => {
          console.log(`🎯 Token found in callback: ${token}`, teacherInfo);
          setFoundToken(token);
          setStatus(`Found token: ${token}`);
          handleStopScanning();
          markAttendanceWithToken(token, teacherInfo);
        },
        id,
        30000
      ); // 30 second timeout

      if (!result.success) {
        throw new Error(result.error || "Failed to start scanning");
      }

      console.log("✅ Scan started successfully");
    } catch (error) {
      console.error("❌ Failed to scan for attendance:", error);
      setStatus("Failed to scan for attendance");
      setIsScanning(false);
      Alert.alert("Error", `Failed to scan for attendance:\n${error.message}`);
    }
  };

  const handleStopScanning = async () => {
    try {
      console.log("🛑 Manually stopping scan...");
      await stopScanning();
      setIsScanning(false);
      setStatus(foundToken ? `Token found: ${foundToken}` : "Scan stopped");
    } catch (error) {
      console.error("❌ Error stopping scan:", error);
    }
  };

  const markAttendanceWithToken = async (token, teacherInfo) => {
    try {
      setStatus("Marking attendance...");
      console.log(`📝 Marking attendance with token: ${token}`, teacherInfo);
      const uniqueId = await DeviceInfo.getUniqueId();

      const attendanceData = {
        // studentId: "STUDENT_ID",
        token: token,
        timestamp: new Date().toISOString(),
        // teacherDevice: teacherInfo.deviceId,
        signalStrength: teacherInfo.rssi,
        deviceId: uniqueId,
        lectureId: lecture_id,
      };
      console.log(attendanceData);
      

      const res = markStudentAttAPI(attendanceData);
      if (!res.success) {
        return;
      }
      console.log(res);
      
      console.log("📤 Sending attendance data:", attendanceData);

      // Simulate network delay
      setTimeout(() => {
        setAttendanceMarked(true);
        setStatus("✅ Attendance marked successfully!");

        Alert.alert(
          "✅ Attendance Marked!",
          `Your attendance has been successfully recorded.\n\nToken: ${token}\nTime: ${new Date().toLocaleTimeString()}\nSignal: ${
            teacherInfo.rssi
          } dBm`
        );
      }, 1500);
    } catch (error) {
      console.error("❌ Failed to mark attendance:", error);
      setStatus("Failed to mark attendance");
      Alert.alert("Error", `Failed to mark attendance: ${error.message}`);
    }
  };

  const resetAttendance = () => {
    console.log("🔄 Resetting attendance state...");
    setFoundToken(null);
    setAttendanceMarked(false);
    setStatus("Ready to scan for attendance");
    setScanProgress(0);
  };

  const getScanningIndicator = () => {
    const dots = ".".repeat(scanProgress + 1);
    return `🔍 Scanning${dots}`;
  };

  return (
    <MainLayout title="Mark Attendence">
      <View style={styles.container}>
        <Text style={styles.title}>👨‍🎓 Student Attendance</Text>

        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{status}</Text>
          {isFocused ? (
            <Text style={styles.focusIndicator}>🟢 Screen Active</Text>
          ) : (
            <Text style={styles.focusIndicator}>🟡 Screen Inactive</Text>
          )}
        </View>

        {foundToken && (
          <View style={styles.tokenContainer}>
            <Text style={styles.tokenLabel}>Found Token: {foundToken}</Text>
            <Text style={styles.tokenStatus}>
              {attendanceMarked ? "✅ Attendance Recorded" : "⏳ Processing..."}
            </Text>
          </View>
        )}

        {isScanning && (
          <View style={styles.scanningContainer}>
            <Text style={styles.scanningText}>{getScanningIndicator()}</Text>
            <Text style={styles.scanningSubtext}>
              Stay near teacher's device
            </Text>
            <Text style={styles.scanningHelp}>
              Looking for attendance tokens...
            </Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={
              isScanning
                ? "Scanning..."
                : attendanceMarked
                ? "Attendance Marked ✅"
                : "Mark Attendance"
            }
            onPress={handleMarkAttendance}
            disabled={isScanning || attendanceMarked}
            color={attendanceMarked ? "#28a745" : "#007bff"}
          />
        </View>

        {isScanning && (
          <View style={styles.buttonContainer}>
            <Button
              title="Stop Scanning"
              onPress={handleStopScanning}
              color="#dc3545"
            />
          </View>
        )}

        {(attendanceMarked || foundToken) && (
          <View style={styles.buttonContainer}>
            <Button
              title="Scan Again"
              onPress={resetAttendance}
              color="#6c757d"
            />
          </View>
        )}

        <View style={styles.debugContainer}>
          <Text style={styles.debugText}>
            Debug: {isScanning ? "Scanning" : "Not scanning"} | Found:{" "}
            {foundToken || "None"} | Marked: {attendanceMarked ? "Yes" : "No"}
          </Text>
        </View>
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#343a40",
  },
  statusContainer: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  focusIndicator: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 5,
    fontWeight: "bold",
  },
  tokenContainer: {
    backgroundColor: "#d4edda",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  tokenLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#155724",
  },
  tokenStatus: {
    fontSize: 14,
    color: "#155724",
    marginTop: 5,
  },
  scanningContainer: {
    backgroundColor: "#fff3cd",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  scanningText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#856404",
  },
  scanningSubtext: {
    fontSize: 12,
    color: "#856404",
    marginTop: 5,
  },
  scanningHelp: {
    fontSize: 10,
    color: "#6c757d",
    marginTop: 5,
  },
  buttonContainer: {
    marginVertical: 8,
  },
  debugContainer: {
    backgroundColor: "#e9ecef",
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  debugText: {
    fontSize: 10,
    color: "#6c757d",
    textAlign: "center",
  },
});
export default StudentScreen;
