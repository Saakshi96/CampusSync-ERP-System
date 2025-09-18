import MainLayout from "@components/Layouts/MainLayout";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { addDepartment } from "../../../Actions/Controllers/DepartmentController";

const AddDepartment = () => {
  const [department, setDepartment] = useState({
    name: "",
    code: "",
    contactEmail: "",
    contactPhone: "",
    status: "active",
  });

  const handleSubmit = async () => {
    if (!department.name || !department.code) {
      Alert.alert("Validation Error", "Name and Code are required!");
      return;
    }

    Alert.alert("Success", "Department added successfully!");
    const res = await addDepartment(department)
    console.log(res);
    
    if(res.success)
    {
        console.log(res);
    }
    else
    {
        console.log(res);
    }
  };

  return (
    <MainLayout title={"Add Department"}>
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Department Name"
          value={department.name}
          onChangeText={(text) =>
            setDepartment({ ...department, name: text })
          }
        />

        <TextInput
          style={styles.input}
          placeholder="Department Code"
          value={department.code}
          onChangeText={(text) =>
            setDepartment({ ...department, code: text })
          }
        />

        <TextInput
          style={styles.input}
          placeholder="Contact Email"
          keyboardType="email-address"
          value={department.contactEmail}
          onChangeText={(text) =>
            setDepartment({ ...department, contactEmail: text })
          }
        />

        <TextInput
          style={styles.input}
          placeholder="Contact Phone"
          keyboardType="phone-pad"
          value={department.contactPhone}
          onChangeText={(text) =>
            setDepartment({ ...department, contactPhone: text })
          }
        />

        {/* 🔹 Styled Picker */}
        <View style={styles.dropdownContainer}>
          <Text style={styles.label}>Status</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={department.status}
              onValueChange={(value) =>
                setDepartment({ ...department, status: value })
              }
              style={styles.picker}
              dropdownIconColor="#2563EB"
            >
              <Picker.Item label="Active ✅" value="active" />
              <Picker.Item label="Inactive ❌" value="inactive" />
            </Picker>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>💾 Save Department</Text>
        </TouchableOpacity>
      </View>
    </MainLayout>
  );
};

export default AddDepartment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F9FAFB",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginVertical: 8,
    backgroundColor: "#fff",
  },
  dropdownContainer: {
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#374151",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 2, 
    shadowColor: "#000", 
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    borderStyle:"none",
  },
  picker: {
    height: 50,
    width: "100%",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
