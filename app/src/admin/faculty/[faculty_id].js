import MainLayout from "@components/Layouts/MainLayout";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import {
  getFacultyById,
  updateFaculty,
} from "../../../Actions/Controllers/FacultyController";
import DatePicker from "../../../Components/UI/DatePicker";
import Picker from "../../../Components/UI/Picker";
import { FacultyDesignations } from "../../../Constants/facultyDesignation";

const FacultyDetails = () => {
  const { faculty_id } = useLocalSearchParams();
  const [faculty, setFaculty] = useState({});
  const [departments, setDepartments] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [newSpecialization, setNewSpecialization] = useState("");
  const [updatedFields, setUpdatedFields] = useState({});
  const [profileImage, setProfileImage] = useState(null);

  // Fetch faculty data
  useEffect(() => {
    const getFaculty = async () => {
      const res = await getFacultyById(faculty_id);
      if (res.status) setFaculty(res.data);
    };
    if (faculty_id) getFaculty();
  }, [faculty_id]);

  // Fetch departments
  useEffect(() => {
    const getDepartments = async () => {
      try {
        const res = await getAllDepartment();
        if (res.success) setDepartments(res.data);
        else console.error("Failed to fetch departments:", res.message);
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };
    if (isEditing) getDepartments();
  }, [isEditing]);

  // Pick profile image
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return alert("Permission denied");

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setProfileImage(uri);
      setUpdatedFields((prev) => ({ ...prev, photo: uri }));
    }
  };

  // Handle field changes
  const handleChange = (field, value) => {
    setFaculty((prev) => ({ ...prev, [field]: value }));
    setUpdatedFields((prev) => ({ ...prev, [field]: value }));
  };

  const handleContactChange = (field, value) => {
    setFaculty((prev) => ({
      ...prev,
      contacts: { ...prev.contacts, [field]: value },
    }));
    setUpdatedFields((prev) => ({
      ...prev,
      contacts: { ...(prev.contacts || {}), [field]: value },
    }));
  };

  const handleQualificationChange = (index, field, value) => {
    const newQualifications = [...(faculty.qualifications || [])];
    newQualifications[index][field] = value;
    setFaculty((prev) => ({ ...prev, qualifications: newQualifications }));
    setUpdatedFields((prev) => ({
      ...prev,
      qualifications: newQualifications,
    }));
  };

  const addQualification = () => {
    const newQualification = {
      degree: "",
      discipline: "",
      institute: "",
      year: "",
    };
    const newQualifications = [
      ...(faculty.qualifications || []),
      newQualification,
    ];
    setFaculty((prev) => ({ ...prev, qualifications: newQualifications }));
    setUpdatedFields((prev) => ({
      ...prev,
      qualifications: newQualifications,
    }));
  };

  const addSpecialization = () => {
    if (newSpecialization.trim() === "") return;
    const newSpecs = [
      ...(faculty.specializations || []),
      newSpecialization.trim(),
    ];
    setFaculty((prev) => ({ ...prev, specializations: newSpecs }));
    setUpdatedFields((prev) => ({ ...prev, specializations: newSpecs }));
    setNewSpecialization("");
  };

  const removeSpecialization = (index) => {
    const newSpecs = [...(faculty.specializations || [])];
    newSpecs.splice(index, 1);
    setFaculty((prev) => ({ ...prev, specializations: newSpecs }));
    setUpdatedFields((prev) => ({ ...prev, specializations: newSpecs }));
  };

  const saveChanges = async () => {
    try {


      const res = await updateFaculty(faculty_id, updatedFields);
      if (res.status) {
        setIsEditing(false);
        setUpdatedFields({});
        alert("Faculty updated successfully!");
      } else alert("Failed to update faculty.");
    } catch (error) {
      console.error(error);
      alert("An error occurred.");
    }
  };

  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.split(" ");
    let initials = parts[0][0] || "";
    if (parts.length > 1) initials += parts[parts.length - 1][0];
    return initials.toUpperCase();
  };

  return (
    <MainLayout title={faculty.name}>
      <ScrollView style={styles.container}>
        {/* Profile Card */}
        <View style={styles.cardCenter}>
          {profileImage || faculty.photoUrl ? (
            <Image
              source={{ uri: profileImage || faculty.photoUrl }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.initialsContainer}>
              <Text style={styles.initialsText}>
                {getInitials(faculty.name)}
              </Text>
            </View>
          )}

          {isEditing ? (
            <>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.nameInput}
                value={faculty.name}
                onChangeText={(text) => handleChange("name", text)}
              />

              <Text style={styles.label}>Designation</Text>
              <Picker
                style={styles.designationInput}
                options={FacultyDesignations}
                selectedValue={faculty.designation}
                onValueChange={(value) => handleChange("designation", value)}
              />

              <TouchableOpacity style={styles.addButton} onPress={pickImage}>
                <Text style={styles.addButtonText}>Upload Profile Picture</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.name}>{faculty.name}</Text>
              <Text style={styles.designation}>{faculty.designation}</Text>
            </>
          )}

          <Text style={styles.empCode}>Employee Code: {faculty.empCode}</Text>
          <Text
            style={[
              styles.status,
              faculty.status === "active" ? styles.active : styles.inactive,
            ]}
          >
            {faculty.status}
          </Text>
        </View>

        {/* General Info */}
        <View style={styles.card}>
          <Text style={styles.heading}>General Information</Text>
          {isEditing ? (
            <>
              <Text style={styles.label}>Department</Text>
              <Picker
                options={departments.map((dep) => ({
                  label: dep.name,
                  value: dep._id,
                }))}
                selectedValue={faculty.department.id}
                onValueChange={(value) => handleChange("department", {id:value})}
              />

              <Text style={styles.label}>Join Date</Text>
              <DatePicker
                value={faculty.joinDate}
                onChange={(date) => handleChange("joinDate", date)}
              />

              <Text style={styles.detail}>Office Email: {faculty.email}</Text>

              <Text style={styles.label}>Experience (Years)</Text>
              <TextInput
                style={styles.input}
                value={faculty.experienceYears?.toString()}
                onChangeText={(text) => handleChange("experienceYears", text)}
              />
            </>
          ) : (
            <>
              <Text style={styles.detail}>
                Department: {faculty.department?.name}
              </Text>
              <Text style={styles.detail}>Joined: {faculty.joinDate}</Text>
              <Text style={styles.detail}>Office Email: {faculty.email}</Text>
              <Text style={styles.detail}>
                Experience: {faculty.experienceYears} Year
              </Text>
            </>
          )}
        </View>

        {/* Qualifications */}
        <View style={styles.card}>
          <Text style={styles.heading}>Qualifications</Text>
          {(faculty.qualifications || []).map((q, i) => (
            <View key={i} style={styles.qualItem}>
              {isEditing ? (
                <>
                  <Text style={styles.label}>Degree</Text>
                  <TextInput
                    style={styles.input}
                    value={q.degree}
                    onChangeText={(text) =>
                      handleQualificationChange(i, "degree", text)
                    }
                  />
                  <Text style={styles.label}>Discipline</Text>
                  <TextInput
                    style={styles.input}
                    value={q.discipline}
                    onChangeText={(text) =>
                      handleQualificationChange(i, "discipline", text)
                    }
                  />
                  <Text style={styles.label}>Institute</Text>
                  <TextInput
                    style={styles.input}
                    value={q.institute}
                    onChangeText={(text) =>
                      handleQualificationChange(i, "institute", text)
                    }
                  />
                  <Text style={styles.label}>Year</Text>
                  <TextInput
                    style={styles.input}
                    value={q.year?.toString()}
                    onChangeText={(text) =>
                      handleQualificationChange(i, "year", text)
                    }
                  />
                </>
              ) : (
                <>
                  <Text style={styles.bold}>
                    {q.degree} in {q.discipline}
                  </Text>
                  <Text style={styles.subDetail}>
                    {q.institute}, {q.year}
                  </Text>
                </>
              )}
            </View>
          ))}
          {isEditing && (
            <TouchableOpacity
              style={styles.addButton}
              onPress={addQualification}
            >
              <Text style={styles.addButtonText}>➕ Add Qualification</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Contact */}
        <View style={styles.card}>
          <Text style={styles.heading}>Contact Information</Text>
          {isEditing ? (
            <>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={faculty.contacts?.email}
                onChangeText={(text) => handleContactChange("email", text)}
              />
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                value={faculty.contacts?.phone}
                onChangeText={(text) => handleContactChange("phone", text)}
              />
            </>
          ) : (
            <>
              <Text style={styles.detail}>
                Email: {faculty.contacts?.email}
              </Text>
              <Text style={styles.detail}>
                Phone: {faculty.contacts?.phone}
              </Text>
            </>
          )}
        </View>

        {/* Specializations */}
        <View style={styles.card}>
          <Text style={styles.heading}>Specializations</Text>
          {isEditing && (
            <View style={{ flexDirection: "row", marginBottom: 10 }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Add specialization"
                value={newSpecialization}
                onChangeText={setNewSpecialization}
                onSubmitEditing={addSpecialization}
              />
              <TouchableOpacity
                style={styles.addButtonSmall}
                onPress={addSpecialization}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>Add</Text>
              </TouchableOpacity>
            </View>
          )}
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {(faculty.specializations || []).map((spec, index) => (
              <View key={index} style={styles.chip}>
                <Text style={{ color: "#1D4ED8", fontWeight: "600" }}>
                  {spec}
                </Text>
                {isEditing && (
                  <TouchableOpacity onPress={() => removeSpecialization(index)}>
                    <Text style={{ color: "#fff", marginLeft: 5 }}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Workload */}
        <View style={styles.card}>
          <Text style={styles.heading}>Workload Limits</Text>
          {isEditing ? (
            <>
              <Text style={styles.label}>Max Weekly Hours</Text>
              <TextInput
                style={styles.input}
                value={faculty.workloadLimits?.maxWeeklyHours?.toString()}
                onChangeText={(text) =>
                  handleChange("workloadLimits", {
                    ...faculty.workloadLimits,
                    maxWeeklyHours: text,
                  })
                }
              />
              <Text style={styles.label}>Max Daily Hours</Text>
              <TextInput
                style={styles.input}
                value={faculty.workloadLimits?.maxDailyHours?.toString()}
                onChangeText={(text) =>
                  handleChange("workloadLimits", {
                    ...faculty.workloadLimits,
                    maxDailyHours: text,
                  })
                }
              />
            </>
          ) : (
            <>
              <Text style={styles.detail}>
                Max Weekly Hours: {faculty.workloadLimits?.maxWeeklyHours}
              </Text>
              <Text style={styles.detail}>
                Max Daily Hours: {faculty.workloadLimits?.maxDailyHours}
              </Text>
            </>
          )}
        </View>

        {/* Action Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => (isEditing ? saveChanges() : setIsEditing(true))}
        >
          <Text style={styles.buttonText}>
            {isEditing ? "Save Changes" : "Edit Faculty"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardCenter: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  initialsContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
  initialsText: { fontSize: 40, fontWeight: "bold", color: "#666" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 20, fontWeight: "bold", color: "#222" },
  nameInput: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    textAlign: "center",
    paddingVertical: 4,
  },
  designation: { fontSize: 16, color: "#666", marginVertical: 2 },
  designationInput: {
    fontSize: 16,
    color: "#666",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    textAlign: "center",
    paddingVertical: 4,
  },
  empCode: { fontSize: 14, color: "#999" },
  status: {
    marginTop: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    fontSize: 12,
    color: "#fff",
  },
  active: { backgroundColor: "#28a745" },
  inactive: { backgroundColor: "#dc3545" },
  heading: { fontSize: 16, fontWeight: "600", marginBottom: 6, color: "#333" },
  detail: { fontSize: 14, color: "#555", marginBottom: 2 },
  bold: { fontWeight: "600", fontSize: 14, color: "#333" },
  subDetail: { fontSize: 13, color: "#777" },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 4, color: "#444" },
  qualItem: {
    marginBottom: 8,
    backgroundColor: "#25252510",
    padding: 10,
    borderRadius: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#1D4ED8",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  addButtonSmall: {
    marginLeft: 8,
    backgroundColor: "#1D4ED8",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
  },
  addButtonText: { color: "#fff", fontWeight: "bold" },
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
  button: {
    backgroundColor: "#0066cc",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});

export default FacultyDetails;
