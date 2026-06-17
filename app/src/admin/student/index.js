import MainLayout from "@components/Layouts/MainLayout";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { getAllStudents } from "../../../Actions/Controllers/StudentController";
import Picker from "../../../Components/UI/Picker";
import { ROUTES } from "../../../Constants/routes";

const StudentListScreen = () => {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState("");
  const { width } = useWindowDimensions();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dep = await getAllDepartment();
        setDepartments(dep.data);

        const allStudents = await getAllStudents();
        setStudents(allStudents.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const filteredStudents = students.filter((s) =>
    selectedDept ? s.department?.id === selectedDept : true
  );

const renderStudentCard = ({ item }) => {
  const initials = item.name
    ? item.name
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "?";

  return (
    <View style={styles.card}>
      {/* Photo / Initials */}
      {item.photoUrl ? (
        <Image source={{ uri: item.photoUrl }} style={styles.photo} />
      ) : (
        <View style={styles.initialsCircle}>
          <Text style={styles.initialsText}>{initials}</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>Email: {item.email || "-"}</Text>
        <Text style={styles.text}>Phone: {item.phone || "-"}</Text>
        <Text style={styles.text}>
          Dept: {item.department?.code || "-"} ({item.department?.name || "-"})
        </Text>
        <Text style={styles.text}>Roll: {item.rollNumber || "-"}</Text>
        <Text style={styles.text}>UIDI: {item.uidi || "-"}</Text>
      </View>

      {/* Right-side column */}
      <View style={{ alignItems: "flex-end" }}>
        {/* Status Badge */}
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: item.status === "active" ? "#38A169" : "#E53E3E" },
          ]}
        >
          <Text style={styles.statusText}>{item.status?.toUpperCase()}</Text>
        </View>

        {/* View Button */}
        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => router.push(`/admin/student/${item.id}`)}
        >
          <Text style={styles.viewButtonText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
  return (
    <MainLayout title="Student List">
      <View style={styles.container}>
        {/* Filter + Add Button Container */}
        <View style={styles.topRow}>
          <View style={styles.filterContainer}>
            <Text style={styles.filterLabel}>Department</Text>
            <Picker
              selectedValue={selectedDept}
              options={[{ label: "All Departments", value: "" }, ...departments.map(d => ({ label: d.name, value: d._id }))]}
              onValueChange={setSelectedDept}
            />
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push(ROUTES.ADMIN_STUDENT_NEW)}
          >
            <Text style={styles.addButtonText}>{width < 480 ? "➕" : "➕ Add Student"}</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredStudents}
          keyExtractor={(item) => item.id}
          renderItem={renderStudentCard}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </MainLayout>
  );
};

export default StudentListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F9FAFB" },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    flexWrap: "wrap",
  },
  filterContainer: {
    flex: 1,
    minWidth: 0,
    marginRight: 12,
  },
  filterLabel: { fontWeight: "600", marginBottom: 4 },

  addButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  addButtonText: { color: "#fff", fontWeight: "600" },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  photo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },

  initialsCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  initialsText: { color: "#fff", fontWeight: "700", fontSize: 18 },

  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  text: { fontSize: 14, color: "#374151", marginTop: 2 },

  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  statusText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  viewButton: {
  marginTop: 8,
  backgroundColor: "#2563EB",
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 8,
},
viewButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },

});
