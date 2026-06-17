import MainLayout from "@components/Layouts/MainLayout";
import Picker from "@components/UI/Picker";
import { SystemAlert } from "@constants/SystemAlert";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { addDepartment } from "../../../Actions/Controllers/DepartmentController";
import { ROUTES } from "../../../Constants/routes";
import { departmentSchema } from "../../../schema/addDepartmentSchema";

const AddDepartment = () => {
  const [department, setDepartment] = useState({
    name: "",
    code: "",
    contactEmail: "",
    contactPhone: "",
    status: "active",
  });

  const handleSubmit = async () => {
    try {
      const result = departmentSchema.safeParse(department);
      if (!result.success) {
        const firstIssue = result.error.issues[0];
        SystemAlert("Validation Error", firstIssue.message);
        return;
      }

      const res = await addDepartment(department);
      if (res.success) {
        SystemAlert("Success", "Department added successfully!");
        setDepartment({
          name: "",
          code: "",
          contactEmail: "",
          contactPhone: "",
          status: "active",
        });
        router.push(ROUTES.ADMIN_DEPARTMENTS);
      } else {
        SystemAlert(
          "Error",
          res.message || "Failed to add department. Please try again."
        );
      }
    } catch (error) {
      SystemAlert(
        "Error",
        "An unexpected error occurred. Please check your connection."
      );
    }
  };

  return (
    <MainLayout title={"Add Department"}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 20}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.container}>
            <View style={styles.headerSection}>
              <View style={styles.iconContainer}>
                <Text style={styles.headerIcon}>🏢</Text>
              </View>
              <Text style={styles.heading}>Create New Department</Text>
              <Text style={styles.subheading}>
                Fill in the details below to add a new department
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Department Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Human Resources"
                placeholderTextColor="#9CA3AF"
                value={department.name}
                onChangeText={(text) =>
                  setDepartment({ ...department, name: text })
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Department Code</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., HR-01"
                placeholderTextColor="#9CA3AF"
                value={department.code}
                onChangeText={(text) =>
                  setDepartment({ ...department, code: text })
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Contact Email</Text>
              <TextInput
                style={styles.input}
                placeholder="department@example.com"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                value={department.contactEmail}
                onChangeText={(text) =>
                  setDepartment({ ...department, contactEmail: text })
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Contact Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="+1 (555) 123-4567"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                value={department.contactPhone}
                onChangeText={(text) => {
                  // 🔹 Use a regular expression to filter out non-numeric characters
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  setDepartment({ ...department, contactPhone: cleanedText });
                }}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Status</Text>
              {/* 🔹 Use the imported component here */}
              <Picker
                options={[
                  { label: "Active ✅", value: "active" },
                  { label: "Inactive ❌", value: "inactive" },
                ]}
                selectedValue={department.status}
                onValueChange={(value) =>
                  setDepartment({ ...department, status: value })
                }
              />
            </View>
          </View>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>💾 Save Department</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </MainLayout>
  );
};

export default AddDepartment;

const styles = StyleSheet.create({
  // 🔹 Keep the general page styles here
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F4F6",
  },
  headerSection: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F0F9FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#E0F2FE",
  },
  headerIcon: {
    fontSize: 36,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1E293B",
    marginBottom: 8,
    textAlign: "center",
  },
  subheading: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#4B5563",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    color: "#374151",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: "#F3F4F6",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  button: {
    backgroundColor: "#1D4ED8",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#1D4ED8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
