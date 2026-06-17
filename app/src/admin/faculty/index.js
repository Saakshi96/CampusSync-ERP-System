import MainLayout from "@components/Layouts/MainLayout";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { getAllFaculties } from "../../../Actions/Controllers/FacultyController";
import Picker from "../../../Components/UI/Picker";
import { FacultyDesignations } from "../../../Constants/facultyDesignation";
import { ROUTES } from "../../../Constants/routes";

const FacultyList = ({ navigation }) => {
  const [search, setSearch] = useState("");
  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [deptFilter, setDeptFilter] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllFaculties();
        if (res.success) setFaculty(res.data);

        const deptRes = await getAllDepartment();
        if (deptRes.success) setDepartments(deptRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const filteredData = faculty.filter(f =>
    (f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.designation.toLowerCase().includes(search.toLowerCase()) ||
      f.primaryDept?.toLowerCase().includes(search.toLowerCase())) &&
    (deptFilter ? f.department?.id === deptFilter : true) &&
    (designationFilter ? f.designation === designationFilter : true)
  );

  const resetFilters = () => {
    setDeptFilter("");
    setDesignationFilter("");
  };

  const renderFacultyCard = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>{item.designation}</Text>
        <Text style={styles.text}>Dept: {item.department?.code || "-"}</Text>
        <Text
          style={[
            styles.status,
            item.status === "active"
              ? styles.active
              : item.status === "on-leave"
              ? styles.onLeave
              : styles.inactive,
          ]}
        >
          {item.status?.toUpperCase() || "-"}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.viewButton}
        onPress={() => router.push(`${ROUTES.ADMIN_FACULTYS}/${item.id}`)}
      >
        <Text style={styles.viewText}>View</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <MainLayout title="Faculty List">
      <View style={styles.container}>
        <View style={styles.header}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search faculty by name, designation or dept..."
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity
            style={styles.newButton}
            onPress={() => router.push(ROUTES.ADMIN_FACULTYS_NEW)}
          >
            <Text style={styles.viewText}>New</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filtersRow}>
          <View style={styles.filter}>
            <Text style={styles.filterLabel}>Department</Text>
            <Picker
              selectedValue={deptFilter}
              options={[{ label: "All Departments", value: "" }, ...departments.map(d => ({ label: d.name, value: d._id }))]}
              onValueChange={setDeptFilter}
            />
          </View>
          <View style={styles.filter}>
            <Text style={styles.filterLabel}>Designation</Text>
            <Picker
              selectedValue={designationFilter}
              options={[{ label: "All Designations", value: "" }, ...FacultyDesignations]}
              onValueChange={setDesignationFilter}
            />
          </View>
          {(deptFilter || designationFilter) && (
            <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filteredData}
          keyExtractor={(item) => item._id}
          renderItem={renderFacultyCard}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </MainLayout>
  );
};

export default FacultyList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 14,
    flex: 1,
    marginRight: 10,
  },
  newButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  viewText: { color: "#fff", fontWeight: "600" },
  filtersRow: { flexDirection: "row", alignItems: "center", marginBottom: 16, flexWrap: "wrap" },
  filter: { flex: 1, minWidth: 140, marginRight: 10 },
  filterLabel: { fontWeight: "600", marginBottom: 4 },
  resetButton: { backgroundColor: "#E74C3C", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  resetText: { color: "#fff", fontWeight: "600" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  text: { fontSize: 14, color: "#374151", marginTop: 2 },
  status: { marginTop: 6, fontWeight: "700", paddingVertical: 2, paddingHorizontal: 8, borderRadius: 8, alignSelf: "flex-start" },
  active: { backgroundColor: "#DCFCE7", color: "#166534" },
  inactive: { backgroundColor: "#FEE2E2", color: "#991B1B" },
  onLeave: { backgroundColor: "#FEF9C3", color: "#854D0E" },
  viewButton: { backgroundColor: "#2563EB", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginLeft: 12 },
});
