import MainLayout from "@components/Layouts/MainLayout";
import { SystemAlert } from "@constants/SystemAlert";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import {
    getRoomById,
    updateRoom,
} from "../../../Actions/Controllers/RoomsController";
import Picker from "../../../Components/UI/Picker";
import { availableRoomResources, roomTypes } from "../../../Constants/RoomData";

const RoomManager = () => {
  const { room_id } = useLocalSearchParams();

  const [room, setRoom] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [mode, setMode] = useState("view");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    roomNumber: "",
    name: "",
    capacity: "",
    departmentId: "",
    type: "",
    resources: [],
  });

  const [selectedResource, setSelectedResource] = useState("");

  useEffect(() => {
    if (!room_id) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [roomRes, deptRes] = await Promise.all([
          getRoomById(room_id),
          getAllDepartment(),
        ]);

        if (roomRes.success) {
          const r = roomRes.data;
          setRoom(r);
          setForm({
            roomNumber: r.roomNumber || "",
            name: r.name || "",
            capacity: String(r.capacity || ""),
            departmentId: r.department?._id || "",
            type: r.type || "",
            resources: r.resources || [],
          });
        }

        if (deptRes.success) setDepartments(deptRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [room_id]);

  const handleChange = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleAddResource = () => {
    if (selectedResource && !form.resources.includes(selectedResource)) {
      setForm((prev) => ({
        ...prev,
        resources: [...prev.resources, selectedResource],
      }));
      setSelectedResource("");
    }
  };

  const handleRemoveResource = (resource) => {
    setForm((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r !== resource),
    }));
  };

  const handleSave = async () => {
    if (!room) return;
    setLoading(true);
    const updatedFields = {};

    if (form.roomNumber !== room.roomNumber)
      updatedFields.roomNumber = form.roomNumber;
    if (form.name !== room.name) updatedFields.name = form.name;
    if (Number(form.capacity) !== room.capacity)
      updatedFields.capacity = Number(form.capacity);
    if (form.departmentId !== room.department?._id)
      updatedFields.department = form.departmentId;
    if (form.type !== room.type) updatedFields.type = form.type;

    const currentResourcesString = form.resources.sort().join(",");
    const originalResourcesString = (room.resources || []).sort().join(",");
    if (currentResourcesString !== originalResourcesString) {
      updatedFields.resources = form.resources;
    }

    if (Object.keys(updatedFields).length === 0) {
      setMode("view");
      setLoading(false);
      return;
    }

    try {
      const res = await updateRoom(room_id, updatedFields);
      console.log(res);
      
      if (res.success) {
        const updatedRoom = {
          ...room,
          ...updatedFields,
          department:
            departments.find((d) => d._id === form.departmentId) ||
            room.department,
        };
        setRoom(updatedRoom);
        setMode("view");
      } else SystemAlert("Update failed:", res.message);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !room) {
    return (
      <MainLayout
        loading={loading}
        title={mode === "edit" ? "Edit Room" : "Room Details"}
      >
        <Text style={styles.loadingText}>Loading room data...</Text>
      </MainLayout>
    );
  }

  if (!loading && (!room || !room.id)) {
    return (
      <MainLayout
        loading={loading}
        title={mode === "edit" ? "Edit Room" : "Room Details"}
      >
        <Text style={styles.loadingText}>No Room Data Found.</Text>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      loading={loading}
      title={mode === "edit" ? "Edit Room" : "Room Details"}
    >
      <ScrollView style={styles.container}>
        {mode === "view" ? (
          <>
            <View style={styles.cardCenter}>
              <Text style={styles.name}>{room.roomNumber}</Text>
              <Text style={styles.designation}>{room.name}</Text>
              <Text style={styles.detail}>
                Department: {room.department?.name || "-"}
              </Text>
              <Text style={styles.detail}>Type: {room.type || "-"}</Text>
              <Text style={styles.detail}>Capacity: {room.capacity}</Text>
              <Text style={styles.detail}>
                Resources: {room.resources?.join(", ") || "-"}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setMode("edit")}
            >
              <Text style={styles.buttonText}>Edit Room</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.heading}>Edit Room</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Room Number</Text>
                <TextInput
                  style={styles.input}
                  value={form.roomNumber}
                  onChangeText={(text) => {
                    const cleanedText = text.replace(/[^0-9]/g, "");
                    handleChange("roomNumber", cleanedText);
                  }}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                  style={styles.input}
                  value={form.name}
                  onChangeText={(text) => handleChange("name", text)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Capacity</Text>
                <TextInput
                  style={styles.input}
                  value={form.capacity}
                  keyboardType="numeric"
                                    onChangeText={(text) => {
                    const cleanedText = text.replace(/[^0-9]/g, "");
                    handleChange("capacity", cleanedText);
                  }}
        
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Department</Text>
                <Picker
                  selectedValue={form.departmentId}
                  onValueChange={(val) => handleChange("departmentId", val)}
                  options={[
                    { label: "Select Department", value: "" },
                    ...departments.map((d) => ({
                      label: d.name,
                      value: d._id,
                    })),
                  ]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Room Type</Text>
                <Picker
                  selectedValue={form.type}
                  onValueChange={(val) => handleChange("type", val)}
                  options={[
                    { label: "Select Room Type", value: "" },
                    ...roomTypes.map((r) => ({ label: r, value: r })),
                  ]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Resources</Text>
                <View style={styles.resourcesPickerRow}>
                  <View style={{ flex: 1 }}>
                    <Picker
                      selectedValue={selectedResource}
                      onValueChange={setSelectedResource}
                      options={[
                        { label: "Select Resource", value: "" },
                        ...availableRoomResources.map((r) => ({
                          label: r,
                          value: r,
                        })),
                      ]}
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.addResourceButton}
                    onPress={handleAddResource}
                  >
                    <Text style={styles.addResourceButtonText}>Add</Text>
                  </TouchableOpacity>
                </View>

                {/* Display chips */}
                <View style={styles.resourceContainer}>
                  {form.resources.map((r) => (
                    <TouchableOpacity
                      key={r}
                      style={[styles.resourceChip, styles.resourceChipSelected]}
                      onPress={() => handleRemoveResource(r)}
                    >
                      <Text
                        style={[
                          styles.resourceText,
                          styles.resourceTextSelected,
                        ]}
                      >
                        {r} ✕
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  if (room) {
                    setForm({
                      roomNumber: room.roomNumber,
                      name: room.name,
                      capacity: String(room.capacity),
                      departmentId: room.department?._id || "",
                      type: room.type || "",
                      resources: room.resources || [],
                    });
                  }
                  setSelectedResource("");
                  setMode("view");
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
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
  name: { fontSize: 20, fontWeight: "bold", color: "#222" },
  designation: { fontSize: 16, color: "#666", marginVertical: 2 },
  detail: { fontSize: 14, color: "#555", marginBottom: 2 },
  heading: { fontSize: 16, fontWeight: "600", marginBottom: 6, color: "#333" },
  button: {
    backgroundColor: "#0066cc",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
    flex: 1,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 8, color: "#4B5563" },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    color: "#374151",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  cancelButton: { backgroundColor: "#6B7280", flex: 1, marginRight: 10 },
  loadingText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#666",
  },
  resourceContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  resourceChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginBottom: 6,
  },
  resourceChipSelected: { backgroundColor: "#0066cc", borderColor: "#0066cc" },
  resourceText: { color: "#374151" },
  resourceTextSelected: { color: "#fff" },
  resourcesPickerRow: {
    flexDirection: "row",
    alignItems: "start",
    gap: 10,
  },
  addResourceButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: "center",
  },
  addResourceButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default RoomManager;
