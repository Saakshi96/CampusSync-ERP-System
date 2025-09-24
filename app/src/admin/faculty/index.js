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
import { getAllFaculties } from "../../../Actions/Controllers/FacultyController";
import { ROUTES } from "../../../Constants/routes";

const FacultyList = ({ navigation }) => {
  const [search, setSearch] = useState("");
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    const fetchFaculties = async () => {
      try {
                const res = await getAllFaculties();
        if (res.success) {
          console.log(res.data);
          setFaculty(res.data);
        } else {
          console.error("Failed to fetch faculties:", res.message);
        }
      } catch (error) {
        console.error("Error fetching faculties:", error);
      }
    };

    fetchFaculties();
  }, []);

  const filteredData = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.designation.toLowerCase().includes(search.toLowerCase()) ||
      f.primaryDept.toLowerCase().includes(search.toLowerCase())
  );

  const renderFacultyCard = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.text}>{item.designation}</Text>
        <Text style={styles.text}>Dept: {item.department.code}</Text>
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
          {item.status.toUpperCase()}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.viewButton}
        onPress={() =>
          router.push(`${ROUTES.ADMIN_FACULTYS}/${item.id}`)
        }
      >
        <Text style={styles.viewText}>View</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <MainLayout title="Faculty List">
      <View style={styles.container}>
        {/* Search */}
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

        {/* List */}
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
  newButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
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
  status: {
    marginTop: 6,
    fontWeight: "700",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  active: { backgroundColor: "#DCFCE7", color: "#166534" },
  inactive: { backgroundColor: "#FEE2E2", color: "#991B1B" },
  onLeave: { backgroundColor: "#FEF9C3", color: "#854D0E" },
  viewButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 12,
  },
  viewText: { color: "#fff", fontWeight: "600" },
});
