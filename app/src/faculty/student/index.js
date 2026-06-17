import MainLayout from "@components/Layouts/MainLayout";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { getAllStudents } from "../../../Actions/Controllers/StudentController";
import Picker from "../../../Components/UI/Picker";

const StudentListScreen = () => {
  const [students, setStudents] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [searchText, setSearchText] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { width } = useWindowDimensions();

  // Dummy options
  const yearOptions = [
    { label: "All Years", value: "" },
    { label: "1st Year", value: "1" },
    { label: "2nd Year", value: "2" },
    { label: "3rd Year", value: "3" },
    { label: "4th Year", value: "4" },
  ];

  const divisionOptions = [
    { label: "All Divisions", value: "" },
    { label: "A", value: "A" },
    { label: "B", value: "B" },
    { label: "C", value: "C" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allStudents = await getAllStudents();
        setStudents(allStudents.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const filteredStudents = students.filter((s) => {
    const matchYear = selectedYear ? s.year === selectedYear : true;
    const matchDivision = selectedDivision ? s.division === selectedDivision : true;
    const matchSearch =
      searchText === "" ||
      s.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchText.toLowerCase()) ||
      s.rollNumber?.toLowerCase().includes(searchText.toLowerCase());
    return matchYear && matchDivision && matchSearch;
  });

  const clearFilters = () => {
    setSelectedYear("");
    setSelectedDivision("");
    setSearchText("");
  };

  const renderStudentCard = ({ item }) => {
  const initials = item.name
    ? item.name
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "?";

    return (
      <View style={styles.card}>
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
          <Text style={styles.text}>Roll: {item.rollNumber || "-"}</Text>
          <Text style={styles.text}>UIDI: {item.uidi || "-"}</Text>
          <Text style={styles.text}>Year: {item.year || "-"}</Text>
          <Text style={styles.text}>Division: {item.division || "-"}</Text>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: item.status === "active" ? "#38A169" : "#E53E3E" },
            ]}
          >
            <Text style={styles.statusText}>{item.status?.toUpperCase()}</Text>
          </View>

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

  const isDesktop = width >= 768;

  return (
    <MainLayout title="Student List">
      <View style={styles.container}>
        {/* Search Input */}
        <TextInput
          placeholder="Search by name, email, or roll number..."
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />

        {/* Filters */}
        {isDesktop ? (
          <View style={styles.filterRow}>
            <View style={styles.filterItem}>
              <Text style={styles.filterLabel}>Year</Text>
              <Picker selectedValue={selectedYear} options={yearOptions} onValueChange={setSelectedYear} />
            </View>
            <View style={styles.filterItem}>
              <Text style={styles.filterLabel}>Division</Text>
              <Picker selectedValue={selectedDivision} options={divisionOptions} onValueChange={setSelectedDivision} />
            </View>
            <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
              <Text style={styles.clearButtonText}>Clear Filter</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.mobileFilterWrapper}>
            <TouchableOpacity
              style={styles.toggleFilterButton}
              onPress={() => setShowMobileFilters(!showMobileFilters)}
            >
              <Text style={styles.toggleFilterButtonText}>Filter</Text>
            </TouchableOpacity>
            {showMobileFilters && (
              <View style={styles.mobileFilters}>
                <View style={styles.filterItem}>
                  <Text style={styles.filterLabel}>Year</Text>
                  <Picker selectedValue={selectedYear} options={yearOptions} onValueChange={setSelectedYear} />
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterLabel}>Division</Text>
                  <Picker selectedValue={selectedDivision} options={divisionOptions} onValueChange={setSelectedDivision} />
                </View>
                <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
                  <Text style={styles.clearButtonText}>Clear Filter</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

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

  searchInput: {
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginBottom: 12,
    backgroundColor: "#fff",
  },

  filterRow: { flexDirection: "row", alignItems: "center", marginBottom: 16, flexWrap: "wrap" },
  filterItem: { marginRight: 12, marginBottom: 8, flex: 1, minWidth: 100 },
  filterLabel: { fontWeight: "600", marginBottom: 4 },
  clearButton: {
    backgroundColor: "#E53E3E",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  clearButtonText: { color: "#fff", fontWeight: "600" },

  mobileFilterWrapper: { marginBottom: 16 },
  toggleFilterButton: { backgroundColor: "#2563EB", padding: 10, borderRadius: 8, alignSelf: "flex-start" },
  toggleFilterButtonText: { color: "#fff", fontWeight: "600" },
  mobileFilters: { marginTop: 8, padding: 12, backgroundColor: "#fff", borderRadius: 8 },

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
  photo: { width: 60, height: 60, borderRadius: 30, marginRight: 16 },
  initialsCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#2563EB", justifyContent: "center", alignItems: "center", marginRight: 16 },
  initialsText: { color: "#fff", fontWeight: "700", fontSize: 18 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  text: { fontSize: 14, color: "#374151", marginTop: 2 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, marginBottom: 8 },
  statusText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  viewButton: { backgroundColor: "#2563EB", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  viewButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },
});
