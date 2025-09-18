import MainLayout from "@components/Layouts/MainLayout";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { ROUTES } from "../../../Constants/routes";
const DepartmentList = ({ navigation }) => {
  const [departments, setDepartments] = useState([]);

  const handleCall = (phone) => {
    if (!phone) return Alert.alert("Phone number not available");
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert("Error opening dialer")
    );
  };

  const handleEmail = (email) => {
    if (!email) return Alert.alert("Email not available");
    Linking.openURL(`mailto:${email}`).catch(() =>
      Alert.alert("Error opening mail client")
    );
  };

  const handelDepartmentView = (id) => {
    router.push(`/src/admin/department/${id}`);
  };
  const handelDepartmentEdit = (id) => {
    router.push(`/src/admin/department/${id}?edit=true`);
  };

  useEffect(() => {
    const getDepartments = async () => {
      const res = await getAllDepartment();
      console.log(res);
      if (res.success) {
        setDepartments(res.data);
      }
    };
    getDepartments();
  }, []);

  const renderDepartment = ({ item }) => (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.name}>{item.name}</Text>
        <View
          style={[
            styles.statusBadge,
            item.status === "active"
              ? styles.activeBadge
              : styles.inactiveBadge,
          ]}
        >
          <Text style={styles.statusText}>
            {item.status?.toUpperCase() ?? "N/A"}
          </Text>
        </View>
      </View>
      <Text style={styles.code}>Code: {item.code}</Text>

      {/* Teachers + Students */}
      <View style={styles.row}>
        <Text style={styles.count}>👨‍🏫 {item.teacherCount} Teachers</Text>
        <Text style={styles.count}>🎓 {item.studentCount} Students</Text>
      </View>

      {/* HOD */}
      <View style={styles.row}>
        <Text style={styles.label}>HOD:</Text>
        <Text style={styles.hodName}>{item.hod?.name ?? "N/A"}</Text>
      </View>

      {/* Contact */}
      <TouchableOpacity onPress={() => handleEmail(item.contactEmail)}>
        <Text style={styles.contact}>📧 {item.contactEmail ?? "N/A"}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleCall(item.contactPhone)}>
        <Text style={styles.contact}>📞 {item.contactPhone ?? "N/A"}</Text>
      </TouchableOpacity>

      {/* Action buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.viewButton]}
          onPress={() => handelDepartmentView(item._id)}
        >
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => handelDepartmentEdit(item._id)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <MainLayout title="Department">
      <View style={styles.container}>
        <View style={styles.buttonRow1}>
          <TouchableOpacity
            style={[styles.button, styles.addButton]}
            onPress={() => router.push(ROUTES.ADMIN_DEPARTMENTS_NEW)}
          >
            <Text style={styles.buttonText}>Add New</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={departments}
          keyExtractor={(item) => item._id}
          renderItem={renderDepartment}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </MainLayout>
  );
};

export default DepartmentList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 16,
    color: "#1E293B",
  },
  list: { paddingBottom: 24 },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    marginVertical: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  name: { fontSize: 18, fontWeight: "700", color: "#0F172A", flex: 1 },
  code: { fontSize: 13, color: "#64748B", marginBottom: 8 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  label: { fontSize: 13, color: "#6B7280", fontWeight: "600", marginRight: 6 },
  hodName: { fontSize: 14, color: "#111827", fontWeight: "600" },

  count: { fontSize: 14, color: "#1F2937", marginRight: 12 },

  contact: { fontSize: 13, color: "#374151", marginVertical: 3 },

  statusBadge: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  activeBadge: { backgroundColor: "#DCFCE7" },
  inactiveBadge: { backgroundColor: "#FEE2E2" },
  statusText: { fontSize: 12, fontWeight: "700", color: "#111827" },

  buttonRow: {
    flexDirection: "row",
    marginTop: 12,
   justifyContent: "flex-end",
  },
    buttonRow1: {
    flexDirection: "row",
    marginTop: 12,
    justifyContent: "flex-end",
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 4,
    maxWidth: 200,
  },
  viewButton: { backgroundColor: "#2563EB" },
  addButton: { backgroundColor: "#2563EB" },
  editButton: { backgroundColor: "#F59E0B" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
