import MainLayout from "@components/Layouts/MainLayout";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { getScheme, updateScheme } from "../../../Actions/Controllers/schemaController";
import Picker from "../../../Components/UI/Picker";



const GetSchemeScreen = () => {
  const { scheme_id } = useLocalSearchParams();
  const [scheme, setScheme] = useState({});
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchScheme = async () => {
    setLoading(true);
    
    try {
      const res = await getScheme(scheme_id);
      setScheme(res.data);
      setFormData(res.data);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch scheme.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(scheme_id)
      fetchScheme();
  }, [scheme_id]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

const handleSave = async () => {
  try {
    const updatedFields = {};

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== scheme[key]) {
        updatedFields[key] = formData[key];
      }
    });

    if (Object.keys(updatedFields).length === 0) {
      Alert.alert("⚠️ No changes", "You haven't made any changes.");
      return;
    }

    console.log("Only updated fields:", updatedFields);

    // TODO: Replace with real update call:
    const res = await updateScheme(scheme_id, updatedFields);
    if (!res.success) throw new Error("Failed to update");
    setScheme((prev) => ({ ...prev, ...updatedFields }));
    setEditMode(false);
    Alert.alert("✅ Success", "Scheme updated successfully");
  } catch (error) {
    console.error("Update error:", error);
    Alert.alert("❌ Error", "Failed to update scheme");
  }
};



  return (
    <MainLayout title="Scheme Details" loading={loading}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          {editMode ? (
            <>
              <FieldInput
                label="📘 Name"
                value={formData.name}
                onChangeText={(val) => handleChange("name", val)}
              />
              <FieldInput
                label="🔤 Code"
                value={formData.code}
                onChangeText={(val) => handleChange("code", val)}
              />
              <FieldInput
                label="📅 Start Year"
                value={String(formData.startYear)}
                keyboardType="numeric"
                onChangeText={(val) => handleChange("startYear", Number(val))}
              />
              <FieldInput
                label="⏳ Duration (Years)"
                value={String(formData.durationYears)}
                keyboardType="numeric"
                onChangeText={(val) =>
                  handleChange("durationYears", Number(val))
                }
              />
                           <Text style={styles.label}>Status</Text>
              <Picker
                style={styles.designationInput}
                options={[
                  { label: "Active", value: "active" },
                  { label: "Inactive", value: "inactive" },
                ]}
                label="📌 Designation"
                selectedValue={formData.status}
                onValueChange={(value) => handleChange("status", value)}
              />


              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.buttonText}>💾 Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setFormData(scheme);
                    setEditMode(false);
                  }}
                >
                  <Text style={styles.buttonText}>↩️ Cancel</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Field label="📘 Name" value={scheme.name} />
              <Field label="🔤 Code" value={scheme.code} />
              <Field label="📅 Start Year" value={scheme.startYear} />
              <Field label="⏳ Duration (Years)" value={scheme.durationYears} />
              <Field
                label="📌 Status"
                value={scheme?.status?.toUpperCase()}
                status={scheme.status}
              />

              <TouchableOpacity
                style={styles.editButton}
                onPress={() => setEditMode(true)}
              >
                <Text style={styles.buttonText}>✏️ Edit</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </MainLayout>
  );
};

const Field = ({ label, value, status }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <Text
      style={[
        styles.value,
        status === "active"
          ? styles.statusActive
          : status === "inactive"
          ? styles.statusInactive
          : {},
      ]}
    >
      {value}
    </Text>
  </View>
);

const FieldInput = ({ label, value, onChangeText, keyboardType }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType || "default"}
      placeholder={`Enter ${label.replace(/[^a-zA-Z]/g, "")}`}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: "#f2f4f7",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: "#222",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#fefefe",
    fontSize: 15,
  },
  editButton: {
    marginTop: 25,
    backgroundColor: "#007BFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#28a745",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#dc3545",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginLeft: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
  },
  statusActive: {
    backgroundColor: "#DFF6DD",
    color: "#2E7D32",
  },
  statusInactive: {
    backgroundColor: "#FFE0E0",
    color: "#C62828",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
});

export default GetSchemeScreen;
