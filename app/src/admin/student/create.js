import MainLayout from "@components/Layouts/MainLayout";
import { SystemAlert } from "@constants/SystemAlert";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { getAllSchemes } from "../../../Actions/Controllers/schemaController";
import { addStudent } from "../../../Actions/Controllers/StudentController";
import DatePicker from "../../../Components/UI/DatePicker";
import Picker from "../../../Components/UI/Picker";

const CreateStudentScreen = () => {
  const [form, setForm] = useState({
    type: "normal",
    scheme: "",
    rollNumber: "",
    firstName: "",
    lastName: "",
    dob: new Date(),
    gender: "male",
    contactEmail: "",
    contactPhone: "",
    department: "",
    profilePic: null, // ✅ added
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [scheme, setSchem] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDropdowns = async () => {
    setLoading(true);
    try {
      const dep = await getAllDepartment();
      setDepartments(dep.data);
      console.log(dep.data);

      const schmes = await getAllSchemes({ key: "status", value: "active" });
      setSchem(schmes.data);
    } catch (error) {
      SystemAlert("Error", "Failed to load department data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDropdowns();
  }, []);

  const handleChange = (field, value) => {
    console.log(field, value);

    setForm((prev) => ({ ...prev, [field]: value }));
  };


  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setForm({ ...form, profilePic: result.assets[0].uri });
    }
  };

  const handleSubmit = async () => {
    console.log(form);

    if (
      !form.firstName ||
      !form.lastName ||
      !form.contactEmail ||
      !form.department
    ) {
      SystemAlert("Missing Fields", "Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await addStudent(form);
      if (res.success) {
        SystemAlert("✅ Success", "Student created successfully");
        setForm({
          rollNumber: "",
          firstName: "",
          lastName: "",
          dob: new Date(),
          gender: "male",
          contactEmail: "",
          contactPhone: "",
          department: "",
          profilePic: null,
        });
      } else {
        SystemAlert("❌ Error", res.message || "Failed to create student");
      }
    } catch (error) {
      console.error(error);
      SystemAlert("❌ Error", "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout title="Add Student" loading={false}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F6F9" }}>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
              <Text style={styles.heading}>Student Information</Text>
              <Text style={styles.subheading}>
                Fill out the form below to add a new student. Fields marked with
                * are required.
              </Text>
            </View>

            {/* First Name */}
            <Text style={styles.label}>First Name *</Text>
            <TextInput
              style={styles.input}
              value={form.firstName}
              onChangeText={(val) => handleChange("firstName", val)}
            />

            {/* Last Name */}
            <Text style={styles.label}>Last Name *</Text>
            <TextInput
              style={styles.input}
              value={form.lastName}
              onChangeText={(val) => handleChange("lastName", val)}
            />

            {/* DOB */}
            <Text style={styles.label}>Date of Birth *</Text>
            <DatePicker
              label="Join Date"
              value={form.dob}
              onChange={(d) => handleChange("dob", d)}
            />

            {/* Gender */}
            <Text style={styles.label}>Gender *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                options={[
                  { label: "Male", value: "male" },
                  { label: "Female", value: "female" },
                  { label: "Other", value: "other" },
                ]}
                selectedValue={form.gender}
                onValueChange={(val) => handleChange("gender", val)}
              />
            </View>

            {/* Email */}
            <Text style={styles.label}>Contact Email *</Text>
            <TextInput
              style={styles.input}
              value={form.contactEmail}
              onChangeText={(val) => handleChange("contactEmail", val)}
              keyboardType="email-address"
            />

            {/* Phone */}
            <Text style={styles.label}>Contact Phone</Text>
            <TextInput
              style={styles.input}
              value={form.contactPhone}
              onChangeText={(text) => {
                const cleanedText = text.replace(/[^0-9]/g, "");
                if (cleanedText.length <= 10) {
                  handleChange("contactPhone", cleanedText);
                }
              }}
              keyboardType="phone-pad"
            />

            {/* Department */}
            <Text style={styles.label}>Department *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                options={[
                  { label: "Select Department", value: "" },
                  ...departments.map((d) => ({
                    label: d.name,
                    value: d._id,
                  })),
                ]}
                selectedValue={form.department}
                onValueChange={(val) => handleChange("department", val)}
              />
            </View>

            <Text style={styles.label}>Scheme *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                options={[
                  { label: "Select Scheme", value: "" },
                  ...scheme.map((d) => ({
                    label: d.name,
                    value: d.id,
                  })),
                ]}
                selectedValue={form.scheme}
                onValueChange={(val) => handleChange("scheme", val)}
              />
            </View>

            <Text style={styles.label}>Type</Text>
            <View style={styles.pickerContainer}>
              <Picker
                options={[
                  { label: "Normal", value: "normal" },
                  { label: "DSE", value: "dse" },
                ]}
                selectedValue={form.type}
                onValueChange={(val) => handleChange("type", val)}
              />
            </View>

            {/* Profile Picture */}
            <Text style={styles.label}>Profile Picture</Text>
            <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
              <Text style={{ color: "white" }}>Choose Image</Text>
            </TouchableOpacity>
            {form.profilePic && (
              <Image
                source={{ uri: form.profilePic }}
                style={styles.imagePreview}
              />
            )}
          </ScrollView>

          {/* Sticky Footer Button */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.submitButtonText}>➕ Create Student</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </MainLayout>
  );
};

export default CreateStudentScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F4F6F9",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A202C",
  },
  subheading: {
    fontSize: 14,
    color: "#718096",
    textAlign: "center",
    marginTop: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2D3748",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#F7FAFC",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    color: "#2D3748",
  },
  datePickerInput: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#F7FAFC",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    justifyContent: "center",
    minHeight: 50,
  },
  datePickerText: {
    fontSize: 16,
    color: "#4A5568",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#F7FAFC",
    overflow: "hidden",
  },
  uploadBtn: {
    backgroundColor: "#4a90e2",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 10,
  },
  footer: {
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  submitButton: {
    backgroundColor: "#38A169",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 18,
  },
});
