// app/src/TeacherScreen.js
import { emergencyCleanup } from "@hooks/bluetooth/advertising";
import { generateServiceUUID } from "@hooks/IDGenerator";

import {
  startAdvertising,
  stopAdvertising,
} from "@hooks/bluetooth/advertising";
import {
  isBluetoothEnabled,
  promptToEnableBluetooth,
} from "@hooks/bluetooth/checkBluetoothStatus";
import { requestBluetoothPermissions } from "@hooks/bluetooth/requestPermissions";

import { useIsFocused } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import io from "socket.io-client";
import {
  closeAttendenceAPI,
  markStudentAttMAPI,
  startAttendenceAPI,
} from "../../../Actions/Controllers/verificationController";
import MainLayout from "../../../Components/Layouts/MainLayout";
import { SystemAlert } from "../../../Constants/SystemAlert";
const TeacherScreen = () => {
  const { lecture_id } = useLocalSearchParams();
  const socketRef = useRef(null);
  const [isAdvertising, setIsAdvertising] = useState(false);
  const [currentToken, setCurrentToken] = useState(null);
  const [status, setStatus] = useState("Ready to start attendance");
  const isFocused = useIsFocused();
  const SERVICE_UUID = "12345678-1234-1234-1234-123456789012";
  const [students, setStudents] = useState([]);

  const user = useSelector((store) => store.user.user);
useEffect(() => {
  socketRef.current = io("https://campussync-backened.onrender.com", {
    transports: ["websocket"],
    query: { userId: user.id }, // teacherId sent while connecting
  });

  socketRef.current.on("welcome", (msg) => {
    console.log("Server says:", msg);
  });


  socketRef.current.on("update-attendance", (data) => {
    console.log("Attendance update:", data);

    setStudents((prev) =>
    prev.map((s) =>
      s._id === data.studentId
        ? {
            ...s,
            status: data.status,
            proxy: data.proxy || null, 
          }
        : s
    )
  );

  });

  return () => {
    socketRef.current.disconnect();
  };
}, []);

useEffect(()=>{
  console.log(students);
  
}, [students])


  const handleStartAttendance = async () => {
    const res = await startAttendenceAPI(lecture_id, {
      serviceId: await generateServiceUUID(
        "MR. Prashant Yelurkar",
        "BT-AIDSA",
        "CC"
      ),
      token: "AIDS",
    });
    console.log(res.data);
    
    if (res.success) setStudents(res.data.students);
    else return;
    try {
      setStatus("Checking permissions...");

      const hasPermission = await requestBluetoothPermissions();
      if (!hasPermission) {
        setStatus("Permission denied");
        Alert.alert(
          "Permission Required",
          "Bluetooth permissions are required."
        );
        return;
      }

      setStatus("Checking Bluetooth status...");
      const bluetoothOn = await isBluetoothEnabled();
      if (!bluetoothOn) {
        setStatus("Bluetooth is off");
        Alert.alert(
          "Bluetooth Required",
          "Please turn on Bluetooth to start attendance.",
          [
            {
              text: "Turn On Bluetooth",
              onPress: async () => {
                await promptToEnableBluetooth();
                setTimeout(async () => {
                  const isNowOn = await isBluetoothEnabled();
                  if (isNowOn) handleStartAttendance();
                }, 2000);
              },
            },
            { text: "Cancel", style: "cancel" },
          ]
        );
        return;
      }

      setStatus("Starting attendance session...");
      const id = await generateServiceUUID(
        "MR. Prashant Yelurkar",
        "BT-AIDSA",
        "CC"
      );
      const result = await startAdvertising({ id: id, token: "AIDS" });

      if (result.success) {
        setIsAdvertising(true);
        setCurrentToken(result.token);
        setStatus(`Broadcasting: ${result.token}`);

        Alert.alert(
          "✅ Attendance Session Started!",
          `Session Token: ${result.token}\n\nStudents can now scan for attendance.\n\nSession will auto-stop after 30 minutes.`
        );
      } else {
        throw new Error(result.error || "Failed to start advertising");
      }
    } catch (error) {
      console.error("❌ Failed to start attendance:", error);
      setStatus("Failed to start");
      await emergencyCleanup();
      setIsAdvertising(false);
      setCurrentToken(null);

      Alert.alert(
        "Error",
        `Failed to start attendance session:\n${error.message}`
      );
    }
  };

  const handleStopAttendance = async () => {
    const res = await closeAttendenceAPI(lecture_id);
    if (!res.success) return;
    try {
      setStatus("Stopping attendance...");

      const result = await stopAdvertising();

      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus("Attendance session stopped");

      Alert.alert(
        "✅ Session Stopped",
        "The attendance session has been ended."
      );
    } catch (error) {
      console.error("❌ Error stopping attendance:", error);
      await emergencyCleanup();
      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus("Stopped with cleanup");
    }
  };

  const handleForceReset = async () => {
    try {
      setStatus("Resetting...");
      await emergencyCleanup();

      setIsAdvertising(false);
      setCurrentToken(null);
      setStatus("Reset complete - ready to start");

      Alert.alert("✅ Reset Complete", "All sessions have been reset.");
    } catch (error) {
      console.error("❌ Force reset error:", error);
      setStatus("Reset completed");
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    // Determine the new status based on current status
    const newStatus = currentStatus === "present" ? "absent" : "present";

    try {
      const res = await markStudentAttMAPI({
        lectureId: lecture_id,
        studentId: id,
        status: newStatus, // send the correct toggled status
      });
console.log(res);

      if (res.success) {
        setStudents((prev) =>
          prev.map((s) => (s._id === id ? { ...s, status: newStatus } : s))
        );
      } else {
        SystemAlert("Failed", "Failed to update Status");
      }
    } catch (err) {
      console.error(err);
      SystemAlert("Error", "Something went wrong while updating status");
    }
  };

  return (
    <MainLayout>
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
              {isAdvertising ? "📡 Broadcasting..." : "⏸️ Paused"}
            </Text>
            <Text style={styles.tokenHelp}>
              Service: {SERVICE_UUID.substring(0, 8)}...
            </Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={isAdvertising ? "🟢 Session Active" : "▶️ Start Attendance"}
            onPress={handleStartAttendance}
            disabled={isAdvertising}
            color={isAdvertising ? "#28a745" : "#007bff"}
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

        {/* <View style={styles.buttonContainer}>
        <Button
          title="🔄 Force Reset"
          onPress={handleForceReset}
          color="#6c757d"
        />
      </View> */}

 {students && (
  <ScrollView
    style={styles.listWrapper}
    contentContainerStyle={{ paddingBottom: 30 }}
  >
    {students.length === 0 ? (
      <Text style={styles.emptyText}>No students found</Text>
    ) : (
      students.map((student) => (
        <View key={student._id} style={styles.studentItem}>
          {student.profile ? (
            <Image source={{ uri: student.profile }} style={styles.avatar} />
          ) : (
            <View style={styles.avatar}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>
                {student.name[0]}
              </Text>
            </View>
          )}

          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{student.name}</Text>

            {student.proxy && (
              <View style={styles.proxyTag}>
                <Text style={styles.proxyText}>⚠️ Proxy for</Text>
                <Text style={styles.proxyHighlight}>{student.proxy.name}</Text>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.statusToggle,
                {
                  backgroundColor:
                    student.status === "present" ? "#28a745" : "#dc3545",
                },
              ]}
              onPress={() => toggleStatus(student._id, student.status)}
            >
              <Text style={styles.statusLabel}>
                {student.status.toUpperCase()}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))
    )}
  </ScrollView>
)}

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
  user:{
    flex: 1,
    padding: 20,
    height:"300",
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
    fontSize: 14,
    fontWeight: "bold",
    color: "#155724",
  },
  tokenText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#28a745",
    letterSpacing: 2,
    marginVertical: 5,
  },
  tokenSubtext: {
    fontSize: 12,
    color: "#155724",
  },
  tokenHelp: {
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
  mainContainer: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#1f2937",
  },
  statusBox: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
    elevation: 2,
  },
  tokenBox: {
    backgroundColor: "#e6f4ea",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  actionButton: {
    marginVertical: 8,
  },
  listWrapper: {
    flex: 1,
    marginTop: 10,
  },
  studentItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#6b7280",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  proxyTag: {
    marginTop: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: "#fff3cd",
    borderWidth: 1,
    borderColor: "#ffeeba",
    alignSelf: "flex-start",
  },
  proxyText: {
    fontSize: 12,
    color: "#856404",
    fontWeight: "500",
  },
  proxyHighlight: {
    fontSize: 14,
    fontWeight: "700",
    color: "#856404",
  },
  statusToggle: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
    letterSpacing: 1,
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 15,
    marginTop: 20,
  },
});

export default TeacherScreen;
