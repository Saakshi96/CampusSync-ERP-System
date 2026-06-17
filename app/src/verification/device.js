import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DeviceInfo from "react-native-device-info";
import { verifyDeviceAPI } from "../../Actions/Controllers/verificationController";
// import MainLayout from "../../Components/Layouts/MainLayout";
import { SystemAlert } from "../../Constants/SystemAlert";

export default function DeviceVerificationPage() {
    const [stauts, setStatus] = useState(null)
    const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (Platform.OS == "web") {      
      router.push("/");
    }
  }, [Platform.OS]);
  const handleVerify = async () => {
    const deviceId = await DeviceInfo.getUniqueId();
    setLoading(true)
    try {
      const res = await verifyDeviceAPI({
        deviceId,
        platform: Platform.OS,
      });
      setStatus(res.status)
      if (res.data.success) {
        SystemAlert("🔒 Verified", res.data.message, [
          {
            text: "Back to Home",
            onPress: () => router.push("/"),
          },
        ]);
      } else {
        SystemAlert("🔒 Verification Denied", res.data.message, [
          {
            text: "Back to Home",
            onPress: () => router.push("/"),
          },
        ]);
      }
    } catch (err) {
      SystemAlert("Error", "Something went wrong. Please try again later.", [
        {
          text: "OK",
        },
      ]);
    }
    finally{
        setLoading(false)
    }
  };

  return (
    // <MainLayout title="Verify Device" loading={loading} status={stauts}>
      <View style={styles.page}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <Text style={styles.heading}>Verify this device</Text>

            <Text style={styles.hint}>
              This device will be registered to your student account. Only
              verified devices can mark attendance. To prevent proxy attendance,
              biometric verification will be required when marking attendance.
            </Text>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[styles.btn, styles.btnSecondary]}
                onPress={() => {}}
              >
                <Text style={[styles.btnText, styles.btnTextSecondary]}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.btnPrimary]}
                onPress={handleVerify}
              >
                <Text style={[styles.btnText, styles.btnTextPrimary]}>
                  Verify Device
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footRow}>
              <Text style={styles.smallText}>OS: {Platform.OS}</Text>
              <Text style={styles.smallText}>App: CampusSync</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    // </MainLayout>
  );
}

const { width } = Dimensions.get("window");
const isSmall = width < 380;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  container: {
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: isSmall ? 16 : 22,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  heading: {
    fontSize: isSmall ? 18 : 20,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  hint: {
    fontSize: 13,
    color: "#444",
    lineHeight: 18,
    marginBottom: 18,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPrimary: {
    backgroundColor: "#1f6feb",
    marginLeft: 10,
  },
  btnSecondary: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  btnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  btnTextPrimary: {
    color: "#fff",
  },
  btnTextSecondary: {
    color: "#334155",
  },
  footRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  smallText: {
    fontSize: 11,
    color: "#8892a6",
  },
});
