import MainLayout from "@components/Layouts/MainLayout";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getDepartmentById,
  updateDepartment,
} from "../../../Actions/Controllers/DepartmentController";
import { getAllFaculties } from "../../../Actions/Controllers/FacultyController";
import Picker from "../../../Components/UI/Picker";

const DepartmentDetail = () => {
  const { dept_id, edit } = useLocalSearchParams();
  const [department, setDepartment] = useState({});
  const [originalDepartment, setOriginalDepartment] = useState({});
  const [teacher, setTeacher] = useState([]);
  const [isEditing, setIsEditing] = useState(edit === "true");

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

  const getUpdatedFields = (original, current) => {
    const updated = {};
    for (const key in current) {
      if (typeof current[key] === "object" && current[key] !== null) {
        if (JSON.stringify(current[key]) !== JSON.stringify(original[key])) {
          updated[key] = current[key];
        }
      } else if (current[key] !== original[key]) {
        updated[key] = current[key];
      }
    }
    return updated;
  };

  const handleSave = async () => {
    const updatedFields = getUpdatedFields(originalDepartment, department);

    if (Object.keys(updatedFields).length === 0) {
      Alert.alert("No changes made.");
      return;
    }

    try {
      const res = await updateDepartment(dept_id, updatedFields);
      if (res.success) {
        Alert.alert("Success", "Department updated successfully!");
        setOriginalDepartment(department);
        setIsEditing(false);
      } else {
        Alert.alert("Error", res.message || "Failed to update department.");
      }
    } catch (err) {
      console.error("Update error:", err);
      Alert.alert("Error", "An unexpected error occurred.");
    }
  };

  useEffect(() => {
    const getDepartments = async () => {
      const res = await getDepartmentById(dept_id);
      if (res.success) {
        setDepartment(res.data);
        setOriginalDepartment(res.data);
      }
    };
    if (dept_id) getDepartments();
  }, [dept_id]);

  useEffect(() => {
    const getTeachers = async () => {
      const res = await getAllFaculties({
        key: "deptId",
        value: department._id,
      });
      if (res.success) {
        setTeacher(res.data);
      }
    };
    if (isEditing && department._id) getTeachers();
  }, [isEditing, department._id]);

  return (
    <MainLayout title={department.code}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.headerRow}>
            {isEditing ? (
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Department Name</Text>
                <TextInput
                  style={styles.inputTitle}
                  value={department.name}
                  onChangeText={(text) =>
                    setDepartment({ ...department, name: text })
                  }
                  placeholder="Enter Department Name"
                />
              </View>
            ) : (
              <Text style={styles.name}>{department.name}</Text>
            )}

            <View
              style={[
                styles.statusBadge,
                department.status === "active"
                  ? styles.activeBadge
                  : styles.inactiveBadge,
              ]}
            >
              <Text style={styles.statusText}>
                {department.status?.toUpperCase() ?? "N/A"}
              </Text>
            </View>
          </View>

          {/* Department Code */}
          {isEditing ? (
            <>
              <Text style={styles.label}>Department Code</Text>
              <TextInput
                style={styles.input}
                value={department.code}
                onChangeText={(text) =>
                  setDepartment({ ...department, code: text })
                }
                placeholder="Enter Department Code"
              />
            </>
          ) : (
            <Text style={styles.code}>Code: {department.code}</Text>
          )}

          {/* Teachers + Students */}
          <View style={styles.row}>
            <Text style={styles.count}>
              👨‍🏫 {department.teacherCount} Teachers
            </Text>
            <Text style={styles.count}>
              🎓 {department.studentCount} Students
            </Text>
          </View>

          {/* HOD */}
          <View style={{ marginTop: 12 }}>
            <Text style={styles.label}>Head of Department (HOD)</Text>
            {isEditing ? (
              <Picker
                style={styles.input}
                options={teacher.map((t) => ({
                  label: t.name,
                  value: t.id,
                }))}
                selectedValue={department.hod?.id}
                onValueChange={(value) => {
                  const selectedTeacher = teacher.find((t) => t.id === value);
                  setDepartment({
                    ...department,
                    hod: {
                      id: selectedTeacher.id,
                      name: selectedTeacher.name,
                    },
                  });
                }}
              />
            ) : (
              <Text style={styles.hodName}>
                {department.hod?.name ?? "N/A"}
              </Text>
            )}
          </View>

          {/* Contacts */}
          <View style={{ marginTop: 12 }}>
            <Text style={styles.label}>Contact Email</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={department.contactEmail}
                onChangeText={(text) =>
                  setDepartment({ ...department, contactEmail: text })
                }
                placeholder="Enter Contact Email"
                keyboardType="email-address"
              />
            ) : (
              <TouchableOpacity
                onPress={() => handleEmail(department.contactEmail)}
              >
                <Text style={styles.contact}>
                  📧 {department.contactEmail ?? "N/A"}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={{ marginTop: 12 }}>
            <Text style={styles.label}>Contact Phone</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={department.contactPhone}
                onChangeText={(text) => {
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  setDepartment({ ...department, contactPhone: cleanedText });
                }}
                placeholder="Enter Contact Phone"
                keyboardType="phone-pad"
              />
            ) : (
              <TouchableOpacity
                onPress={() => handleCall(department.contactPhone)}
              >
                <Text style={styles.contact}>
                  📞 {department.contactPhone ?? "N/A"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Action Button */}
        {isEditing ? (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.editText}>💾 Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.editText}>✏️ Edit Department</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </MainLayout>
  );
};

export default DepartmentDetail;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#F3F4F6",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  name: { fontSize: 22, fontWeight: "700", color: "#0F172A", flex: 1 },
  code: { fontSize: 14, color: "#64748B", marginBottom: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
    marginBottom: 4,
  },
  hodName: { fontSize: 16, color: "#111827", fontWeight: "600" },
  count: { fontSize: 15, color: "#1F2937", marginRight: 16 },
  contact: { fontSize: 14, color: "#374151", marginVertical: 6 },
  statusBadge: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  activeBadge: { backgroundColor: "#DCFCE7" },
  inactiveBadge: { backgroundColor: "#FEE2E2" },
  statusText: { fontSize: 13, fontWeight: "700", color: "#111827" },
  editButton: {
    backgroundColor: "#2563EB",
    borderRadius: 12,
    marginTop: 20,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#16A34A",
    borderRadius: 12,
    marginTop: 20,
    paddingVertical: 14,
    alignItems: "center",
  },
  editText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    marginBottom: 12,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
  inputTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    padding: 8,
    backgroundColor: "#F9FAFB",
    marginBottom: 12,
  },
});
