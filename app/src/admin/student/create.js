import MainLayout from "@components/Layouts/MainLayout";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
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
import * as XLSX from 'xlsx';
import {
    addStudent,
    getAllDepartments,
    getAllSchemes,
    getAllSemesters,
} from "../../../Actions/Controllers/StudentController"; // replace with actual

const CreateStudentScreen = () => {
    const [form, setForm] = useState({
        rollNumber: "",
        uidi: "",
        firstName: "",
        lastName: "",
        dob: new Date(),
        gender: "male",
        contactEmail: "",
        contactPhone: "",
        department: "",
        scheme: "",
        admissionYear: new Date().getFullYear().toString(),
        currentSemester: "",
        status: "active",
    });

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [departments, setDepartments] = useState([]);
    const [schemes, setSchemes] = useState([]);
    const [semesters, setSemesters] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState("");

    const fetchDropdowns = async () => {
        setLoading(true);
        try {
            const [dep, sch, sem] = await Promise.all([
                getAllDepartments(),
                getAllSchemes(),
                getAllSemesters(),
            ]);
            setDepartments(dep.data);
            setSchemes(sch.data);
            setSemesters(sem.data);
        } catch (error) {
            Alert.alert("Error", "Failed to load dropdown data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDropdowns();
    }, []);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleDateChange = (event, date) => {
        setShowDatePicker(false);
        if (date) handleChange("dob", date);
    };

    const handleFileUpload = async () => {
        try {
            const res = await DocumentPicker.getDocumentAsync({
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                copyToCacheDirectory: true,
            });

            if (res.canceled) {
                setUploadMessage("File upload canceled.");
                return;
            }

            setLoading(true);
            const fileUri = res.assets[0].uri;
            const response = await fetch(fileUri);
            const data = await response.arrayBuffer();
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const json = XLSX.utils.sheet_to_json(worksheet);

            // Process and upload the student data from the Excel file
            // You would likely have a bulkUploadStudents API call here
            const studentsToUpload = json.map(student => ({
                rollNumber: student["Roll Number"], // Map spreadsheet column names to form fields
                firstName: student["First Name"],
                // ... map all other fields
            }));
            
            // Example of a mock API call for bulk upload
            // const bulkUploadRes = await bulkUploadStudents(studentsToUpload);
            // if (bulkUploadRes.success) {
            //     setUploadMessage("✅ Students uploaded successfully!");
            // } else {
            //     setUploadMessage("❌ Failed to upload students. Please check the file format.");
            // }

            setUploadMessage(`✅ ${json.length} records processed from Excel.`);

        } catch (error) {
            console.error(error);
            setUploadMessage("❌ Error processing file.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!form.rollNumber || !form.firstName || !form.lastName || !form.contactEmail || !form.department || !form.scheme || !form.admissionYear) {
            Alert.alert("Missing Fields", "Please fill all required fields.");
            return;
        }

        try {
            setLoading(true);
            const res = await addStudent(form);
            if (res.success) {
                Alert.alert("✅ Success", "Student created successfully");
                setForm({ ...form, rollNumber: "", firstName: "", lastName: "", contactEmail: "" });
            } else {
                Alert.alert("❌ Error", res.message || "Failed to create student");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("❌ Error", "Server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout title="Add Student" loading={loading}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.heading}>Student Information</Text>
                    <Text style={styles.subheading}>
                        Fill out the form below to add a new student. Fields marked with * are required.
                    </Text>
                </View>

                {/* File Upload Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Bulk Upload</Text>
                    <TouchableOpacity style={styles.uploadButton} onPress={handleFileUpload}>
                        <Text style={styles.uploadButtonText}>📁 Upload Excel File</Text>
                    </TouchableOpacity>
                    {uploadMessage ? (
                        <Text style={[styles.uploadMessage, uploadMessage.startsWith("❌") ? styles.errorText : styles.successText]}>
                            {uploadMessage}
                        </Text>
                    ) : null}
                </View>

                {/* Manual Form Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Manual Entry</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Roll Number *"
                        value={form.rollNumber}
                        onChangeText={(val) => handleChange("rollNumber", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="UIDI"
                        value={form.uidi}
                        onChangeText={(val) => handleChange("uidi", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="First Name *"
                        value={form.firstName}
                        onChangeText={(val) => handleChange("firstName", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Last Name *"
                        value={form.lastName}
                        onChangeText={(val) => handleChange("lastName", val)}
                    />

                    <TouchableOpacity
                        style={styles.datePickerInput}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.datePickerText}>DOB: {form.dob.toDateString()}</Text>
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DateTimePicker
                            value={form.dob}
                            mode="date"
                            display="default"
                            onChange={handleDateChange}
                        />
                    )}

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.gender}
                            onValueChange={(val) => handleChange("gender", val)}
                        >
                            <Picker.Item label="Male" value="male" />
                            <Picker.Item label="Female" value="female" />
                            <Picker.Item label="Other" value="other" />
                        </Picker>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder="Contact Email *"
                        value={form.contactEmail}
                        onChangeText={(val) => handleChange("contactEmail", val)}
                        keyboardType="email-address"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Contact Phone"
                        value={form.contactPhone}
                        onChangeText={(val) => handleChange("contactPhone", val)}
                        keyboardType="phone-pad"
                    />

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.department}
                            onValueChange={(val) => handleChange("department", val)}
                        >
                            <Picker.Item label="Select Department" value="" />
                            {departments.map((d) => (
                                <Picker.Item key={d.id} label={d.name} value={d.id} />
                            ))}
                        </Picker>
                    </View>

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.scheme}
                            onValueChange={(val) => handleChange("scheme", val)}
                        >
                            <Picker.Item label="Select Scheme" value="" />
                            {schemes.map((s) => (
                                <Picker.Item key={s.id} label={s.name} value={s.id} />
                            ))}
                        </Picker>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder="Admission Year *"
                        value={form.admissionYear}
                        onChangeText={(val) => handleChange("admissionYear", val)}
                        keyboardType="numeric"
                    />

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.currentSemester}
                            onValueChange={(val) => handleChange("currentSemester", val)}
                        >
                            <Picker.Item label="Select Semester" value="" />
                            {semesters.map((s) => (
                                <Picker.Item key={s.id} label={s.name} value={s.id} />
                            ))}
                        </Picker>
                    </View>

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={form.status}
                            onValueChange={(val) => handleChange("status", val)}
                        >
                            <Picker.Item label="Active" value="active" />
                            <Picker.Item label="Passout" value="passout" />
                            <Picker.Item label="Dropout" value="dropout" />
                        </Picker>
                    </View>

                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        <Text style={styles.submitButtonText}>➕ Create Student</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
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
    sectionContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#2D3748",
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#E2E8F0",
        paddingBottom: 5,
    },
    uploadButton: {
        backgroundColor: "#4299E1",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    uploadButtonText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 16,
    },
    uploadMessage: {
        marginTop: 10,
        textAlign: "center",
        fontSize: 14,
    },
    errorText: {
        color: "#E53E3E",
    },
    successText: {
        color: "#38A169",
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
    submitButton: {
        backgroundColor: "#38A169",
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 20,
    },
    submitButtonText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 18,
    },
});
