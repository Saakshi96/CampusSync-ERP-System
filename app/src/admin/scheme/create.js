import MainLayout from "@components/Layouts/MainLayout";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { addScheme } from "../../../Actions/Controllers/schemaController";

const CreateSchemeScreen = () => {
  const [form, setForm] = useState({
    name: "",
    code: "",
    startYear: "",
    durationYears: "4",
    status: "active",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.code || !form.startYear) {
      Alert.alert("Validation", "Please fill all required fields.");
      return;
    }

    try {
      const response = await addScheme(form)

      if (response.success) {
        Alert.alert("Success", "Scheme created successfully!");
        setForm({
          name: "",
          code: "",
          startYear: "",
          durationYears: "4",
          status: "active",
        });
      } else {
        Alert.alert("Error", data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to create scheme");
    }
  };

  return (
<MainLayout title="Scheme">
      <ScrollView style={styles.container}>
      <Text style={styles.title}>Create New Scheme</Text>

      <Text style={styles.label}>Scheme Name*</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. CBCGS-HME 2023"
        value={form.name}
        onChangeText={(text) => handleChange("name", text)}
      />

      <Text style={styles.label}>Scheme Code*</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. HME2023"
        value={form.code}
        onChangeText={(text) => handleChange("code", text)}
      />

      <Text style={styles.label}>Start Year*</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="e.g. 2023"
        value={form.startYear}
        onChangeText={(text) => handleChange("startYear", text)}
      />

      <Text style={styles.label}>Duration (Years)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={form.durationYears}
        onChangeText={(text) => handleChange("durationYears", text)}
      />

      <Text style={styles.label}>Status</Text>
      <View style={styles.statusContainer}>
        {["active", "inactive"].map((statusOption) => (
          <TouchableOpacity
            key={statusOption}
            style={[
              styles.statusButton,
              form.status === statusOption && styles.selectedStatus,
            ]}
            onPress={() => handleChange("status", statusOption)}
          >
            <Text
              style={[
                styles.statusText,
                form.status === statusOption && styles.selectedStatusText,
              ]}
            >
              {statusOption.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Create Scheme</Text>
      </TouchableOpacity>
    </ScrollView>
</MainLayout>
  );
};

export default CreateSchemeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  statusContainer: {
    flexDirection: "row",
    marginTop: 6,
  },
  statusButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginRight: 10,
  },
  selectedStatus: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  statusText: {
    fontSize: 14,
    color: "#374151",
  },
  selectedStatusText: {
    color: "#fff",
    fontWeight: "700",
  },
  submitButton: {
    marginTop: 30,
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
