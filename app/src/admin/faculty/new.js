import MainLayout from "@components/Layouts/MainLayout";
import Picker from "@components/UI/Picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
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
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { addFaculty } from "../../../Actions/Controllers/FacultyController";
import DatePicker from "../../../Components/UI/DatePicker";
import PhotoPicker from "../../../Components/UI/PhotoPicker";
import { FacultyDesignations } from "../../../Constants/facultyDesignation";
import { ROUTES } from "../../../Constants/routes";
import { SystemAlert } from "../../../Constants/SystemAlert";
import { addFacultySchema } from "../../../schema/addFacultySchema";

const AddFaculty = () => {
  const [faculty, setFaculty] = useState({
    name: "",
    designation: "Assistant Professor",
    joinDate: "",
    experienceYears: "",
    primaryDeptId: "",
    qualifications: [],
    specializations: [],
    workloadLimits: {
      maxWeeklyHours: "18",
      maxDailyHours: "4",
    },
    contacts: {
      email: "",
      phone: "",
    },
    photo: "",
    status: "active",
  });

  const [departments, setDepartments] = useState([]);
  const [newSpecialization, setNewSpecialization] = useState(""); // For chip input

  useEffect(() => {
    const getDepartments = async () => {
      try {
        const res = await getAllDepartment();
        if (res.success) {
          setDepartments(res.data);
        } else {
          console.error("Failed to fetch departments:", res.message);
        }
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };
    getDepartments();
  }, []);

  // --- Handlers ---
  const handleFacultyChange = (field, value) => {
    setFaculty((prevFaculty) => ({
      ...prevFaculty,
      [field]: value,
    }));
  };

  const handleQualificationChange = (index, field, value) => {
    const newQualifications = [...faculty.qualifications];
    newQualifications[index][field] = value;
    setFaculty((prevFaculty) => ({
      ...prevFaculty,
      qualifications: newQualifications,
    }));
  };

  const handleContactChange = (field, value) => {
    setFaculty((prevFaculty) => ({
      ...prevFaculty,
      contacts: {
        ...prevFaculty.contacts,
        [field]: value,
      },
    }));
  };

  const addQualification = () => {
    setFaculty((prevFaculty) => ({
      ...prevFaculty,
      qualifications: [
        ...prevFaculty.qualifications,
        { degree: "", discipline: "", institute: "", year: "" },
      ],
    }));
  };


  const addSpecialization = () => {
    if (newSpecialization.trim() !== "") {
      setFaculty((prev) => ({
        ...prev,
        specializations: [...prev.specializations, newSpecialization.trim()],
      }));
      setNewSpecialization("");
    }
  };

  const removeSpecialization = (index) => {
    const newSpecs = [...faculty.specializations];
    newSpecs.splice(index, 1);
    setFaculty((prev) => ({ ...prev, specializations: newSpecs }));
  };

  const handleSubmit = async () => {
    const result = addFacultySchema.safeParse(faculty);
    if (!result.success) {
      const firstIssue = result.error.issues[0];
      SystemAlert("Validation Error", `${firstIssue.message}`);
      return;
    }

    try {
      const res = await addFaculty(result.data);      
      if (res.success) {
        SystemAlert("Success", "Faculty added successfully!");
        router.push(ROUTES.ADMIN_FACULTYS);
      } else {
        SystemAlert("Error", res.message || "Failed to add faculty.");
      }
    } catch (error) {
      SystemAlert("Error", "An unexpected error occurred.");
    }
  };

  return (
    <MainLayout title={"Add Faculty"}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.container}>
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.iconContainer}>
                <Text style={styles.headerIcon}>👨‍🏫</Text>
              </View>
              <Text style={styles.heading}>Add New Faculty</Text>
              <Text style={styles.subheading}>
                Enter the details for a new faculty member.
              </Text>
            </View>

            {/* Employee Details */}
            <Text style={styles.sectionHeading}>Employee Details</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Name"
                value={faculty.name}
                onChangeText={(text) => handleFacultyChange("name", text)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Designation</Text>
              <Picker
                options={FacultyDesignations}
                selectedValue={faculty.designation}
                onValueChange={(value) =>
                  handleFacultyChange("designation", value)
                }
              />
            </View>
            <View style={styles.inputGroup}>
              <DatePicker
                label="Join Date"
                value={faculty.joinDate}
                onChange={(date) => handleFacultyChange("joinDate", date)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Experience (Years)</Text>
              <TextInput
                style={styles.input}
                placeholder="Years of experience"
                keyboardType="numeric"
                value={faculty.experienceYears}
                onChangeText={(text) => {
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  handleFacultyChange("experienceYears", cleanedText);
                }}
              />
            </View>

            {/* Department */}
            <Text style={styles.sectionHeading}>Department</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Primary Department</Text>
              <Picker
                options={departments.map((dep) => ({
                  label: dep.name,
                  value: dep._id,
                }))}
                selectedValue={faculty.primaryDeptId}
                onValueChange={(value) =>
                  handleFacultyChange("primaryDeptId", value)
                }
              />
            </View>

            {/* Qualifications */}
            <Text style={styles.sectionHeading}>Qualifications</Text>
            {faculty.qualifications.map((qualification, index) => (
              <View key={index} style={styles.qualificationContainer}>
                <Text style={styles.qualificationTitle}>
                  Qualification #{index + 1}
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Degree (e.g., M.E.)"
                  value={qualification.degree}
                  onChangeText={(text) =>
                    handleQualificationChange(index, "degree", text)
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="Discipline"
                  value={qualification.discipline}
                  onChangeText={(text) =>
                    handleQualificationChange(index, "discipline", text)
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="Institute"
                  value={qualification.institute}
                  onChangeText={(text) =>
                    handleQualificationChange(index, "institute", text)
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="Year"
                  keyboardType="numeric"
                  value={qualification.year}
                  onChangeText={(text) => {
                    const cleanedText = text.replace(/[^0-9]/g, "");
                    handleQualificationChange(index, "year", cleanedText);
                  }}
                />
              </View>
            ))}
            <TouchableOpacity
              style={styles.addButton}
              onPress={addQualification}
            >
              <Text style={styles.addButtonText}>
                {faculty.qualifications.length === 0
                  ? "➕ Add Qualification"
                  : "➕ Add More Qualification"}
              </Text>
            </TouchableOpacity>

            {/* Specializations (Chip Style) */}
            <Text style={styles.sectionHeading}>Specializations</Text>
            <View style={{ flexDirection: "row", marginBottom: 10 }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Add specialization"
                value={newSpecialization}
                onChangeText={setNewSpecialization}
                onSubmitEditing={addSpecialization}
              />
              <TouchableOpacity
                style={{
                  marginLeft: 8,
                  backgroundColor: "#1D4ED8",
                  padding: 14,
                  borderRadius: 12,
                  justifyContent: "center",
                }}
                onPress={addSpecialization}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>Add</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {faculty.specializations.map((spec, index) => (
                <View key={index} style={styles.chip}>
                  <Text style={{ color: "#1D4ED8", fontWeight: "600" }}>
                    {spec}
                  </Text>
                  <TouchableOpacity onPress={() => removeSpecialization(index)}>
                    <Text style={{ color: "#fff", marginLeft: 5 }}>✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            {/* Workload */}
            <Text style={styles.sectionHeading}>Workload Limits</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Max Weekly Hours</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 18"
                keyboardType="numeric"
                value={faculty.workloadLimits.maxWeeklyHours}
                onChangeText={(text) => {
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  if (cleanedText < 40)
                    setFaculty((prev) => ({
                      ...prev,
                      workloadLimits: {
                        ...prev.workloadLimits,
                        maxWeeklyHours: cleanedText,
                      },
                    }));
                }}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Max Daily Hours</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 4"
                keyboardType="numeric"
                value={faculty.workloadLimits.maxDailyHours}
                onChangeText={(text) => {
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  if (cleanedText < 12)
                    setFaculty((prev) => ({
                      ...prev,
                      workloadLimits: {
                        ...prev.workloadLimits,
                        maxDailyHours: cleanedText,
                      },
                    }));
                }}
              />
            </View>

            {/* Contacts */}
            <Text style={styles.sectionHeading}>Contact Details</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., name@college.edu"
                keyboardType="email-address"
                value={faculty.contacts.email}
                onChangeText={(text) => handleContactChange("email", text)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., +1234567890"
                keyboardType="phone-pad"
                value={faculty.contacts.phone}
                onChangeText={(text) => {
                  const cleanedText = text.replace(/[^0-9]/g, "");
                  if (cleanedText.length <= 10) {
                    handleContactChange("phone", cleanedText);
                  }
                }}
              />
            </View>

            {/* Other Details */}
            <Text style={styles.sectionHeading}>Other Details</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Photo</Text>
              <PhotoPicker
                value={faculty.photo}
                onChange={(uri) => handleFacultyChange("photo", uri)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Status</Text>
              <Picker
                options={[
                  { label: "Active ✅", value: "active" },
                  { label: "Inactive ❌", value: "inactive" },
                  { label: "On Leave 💤", value: "on-leave" },
                ]}
                selectedValue={faculty.status}
                onValueChange={(value) => handleFacultyChange("status", value)}
              />
            </View>

            <View style={styles.spacer} />
          </View>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>💾 Save Faculty</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </MainLayout>
  );
};

export default AddFaculty;

// Styles
const styles = StyleSheet.create({
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, padding: 20, backgroundColor: "#F3F4F6" },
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
  headerIcon: { fontSize: 36 },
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
  sectionHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#374151",
    marginTop: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 5,
  },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 8, color: "#4B5563" },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    color: "#374151",
    outlineStyle: "none",
  },
  qualificationContainer: {
    backgroundColor: "#E5E7EB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  qualificationTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#D1D5DB",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: { color: "#4B5563", fontSize: 16, fontWeight: "bold" },
  spacer: { height: 100 },
  buttonContainer: {
    padding: 20,
    backgroundColor: "#F3F4F6",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  submitButton: {
    backgroundColor: "#1D4ED8",
    padding: 8,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#1D4ED8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  submitButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
});
