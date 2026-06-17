import MainLayout from "@components/Layouts/MainLayout";
import { SystemAlert } from "@constants/SystemAlert";
import { useEffect, useState } from "react";
import {
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { addRoom } from "../../../Actions/Controllers/RoomsController";
import Picker from "../../../Components/UI/Picker";
import { availableRoomResources, roomTypes } from "../../../Constants/RoomData";
const AddRoomScreen = () => {
  const [roomNumber, setRoomNumber] = useState("");
  const[name, setName] = useState("");
  const [deptId, setDeptId] = useState("");
  const [type, setType] = useState("classroom");
  const [capacity, setCapacity] = useState("");

  const [selectedResource, setSelectedResource] = useState("");
  const [resources, setResources] = useState([]);

  const [departments, setDepartments] = useState([]);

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
    getDepartments();
  }, []);

  const addResource = () => {
    if (selectedResource && !resources.includes(selectedResource)) {
      setResources([...resources, selectedResource]);
      setSelectedResource("");
    }
  };

  const removeResource = (res) => {
    setResources(resources.filter((r) => r !== res));
  };

  const handleSubmit = async () => {
    if (!roomNumber || !deptId || !capacity || !type) {
      SystemAlert("Error", "Please fill all required fields!");
      return;
    }

    const roomData = {
        name,
      roomNumber,
      deptId,
      type,
      capacity: Number(capacity),
      resources,
    };
    try {
      const res = await addRoom(roomData);
      if (res.success) {
        SystemAlert("Success", res.message);
        setRoomNumber("");
        setDeptId("");
        setType("classroom");
        setCapacity("");
        setResources([]);
        setSelectedResource("");
      } else {
        SystemAlert("Faield", res.message);
      }
    } catch (error) {
      SystemAlert("Faield", res.message);
    }
  };

  return (
    <MainLayout title="Add Room">
      <ScrollView style={styles.container}>
        {/* Room Number */}
        <Text style={styles.label}>Room Number *</Text>
        <TextInput
          style={styles.input}
          value={roomNumber}
          onChangeText={setRoomNumber}
          placeholder="Enter Room Number"
        />

        <Text style={styles.label}>Room Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter Room Name"
        />

        {/* Department Picker */}
        <Text style={styles.label}>Department *</Text>
        <Picker
          selectedValue={deptId}
          options={[
            { label: "Select Department", value: "" },
            ...departments.map((d) => ({
              label: d.name,
              value: d.id || d._id,
            })),
          ]}
          onValueChange={(value) => setDeptId(value)}
          style={styles.picker}
        />

        {/* Room Type Picker */}
        <Text style={styles.label}>Room Type *</Text>
        <Picker
          selectedValue={type}
          options={[
            { label: "Select Type", value: "" },
            ...roomTypes.map((r) => ({ label: r, value: r })),
          ]}
          onValueChange={(value) => setType(value)}
          style={styles.picker}
        />

        {/* Capacity */}
        <Text style={styles.label}>Capacity *</Text>
        <TextInput
          style={styles.input}
          value={capacity}
          onChangeText={setCapacity}
          placeholder="Enter Capacity"
          keyboardType="numeric"
        />

        {/* Resources */}
        <Text style={styles.label}>Resources</Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "start",
            marginBottom: 10,
          }}
        >
          <View style={{ flex: 1 }}>
            <Picker
              selectedValue={selectedResource}
              options={[
                { label: "Select Resource", value: "" },
                ...availableRoomResources.map((res) => ({
                  label: res,
                  value: res,
                })),
              ]}
              onValueChange={(value) => setSelectedResource(value)}
              style={{ flex: 1 }}
            />
          </View>

          {/* Custom Add Button */}
          <TouchableOpacity style={styles.addButton} onPress={addResource}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Resource Chips */}
        <View style={styles.chipContainer}>
          {resources.map((res, idx) => (
            <View key={idx} style={styles.chip}>
              <Text style={{ color: "#fff", fontWeight: "500" }}>{res}</Text>
              <TouchableOpacity onPress={() => removeResource(res)}>
                <Text
                  style={{ color: "#fff", marginLeft: 5, fontWeight: "bold" }}
                >
                  ×
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Submit Button */}
        <View style={{ marginTop: 30 }}>
          <Button title="Add Room" onPress={handleSubmit} color="#4A90E2" />
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default AddRoomScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  label: { fontWeight: "bold", marginTop: 15, fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginTop: 5,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  picker: {
    marginTop: 5,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A90E2",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 5,
  },
  addButton: {
    backgroundColor: "#4A90E2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 10,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
