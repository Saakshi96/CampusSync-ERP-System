import MainLayout from "@components/Layouts/MainLayout";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    useWindowDimensions,
} from "react-native";
import { getAllDepartment } from "../../../Actions/Controllers/DepartmentController";
import { getAllRooms } from "../../../Actions/Controllers/RoomsController";
import Picker from "../../../Components/UI/Picker";
import { availableRoomResources, roomTypes } from "../../../Constants/RoomData";
import { ROUTES } from "../../../Constants/routes";

const RoomsList = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [resourceFilter, setResourceFilter] = useState("");
  const [filtersVisible, setFiltersVisible] = useState(!isMobile);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const deptRes = await getAllDepartment();
        if (deptRes.success) setDepartments(deptRes.data);

        const roomRes = await getAllRooms();
        if (roomRes.success) {
          setRooms(roomRes.data);
          setFilteredRooms(roomRes.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let tempRooms = [...rooms];

    if (searchText) {
      tempRooms = tempRooms.filter((r) =>
        r.roomNumber.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (deptFilter)
      tempRooms = tempRooms.filter((r) => r.department._id === deptFilter);

    if (typeFilter) tempRooms = tempRooms.filter((r) => r.type === typeFilter);

    if (resourceFilter)
      tempRooms = tempRooms.filter((r) => r.resources.includes(resourceFilter));

    setFilteredRooms(tempRooms);
    setFiltersVisible(false);
  }, [searchText, deptFilter, typeFilter, resourceFilter, rooms]);

  const resetFilters = () => {
    setDeptFilter("");
    setTypeFilter("");
    setResourceFilter("");
  };

  useEffect(() => {
    setFiltersVisible(!isMobile);
  }, [isMobile]);

  const numColumns = Math.floor(width / 400) || 1;

  return (
    <MainLayout title="Rooms">
      <ScrollView style={styles.container}>
        {/* Top: Search + Add Room */}
        <View style={styles.topRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by Room Number"
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity
            style={styles.addRoomBtn}
            onPress={() => router.push(ROUTES.ADMIN_ROOM_NEW)}
          >
            <Text style={styles.addRoomText}>
              {isMobile ? "+" : "+ Add Room"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filters */}
        {isMobile ? (
          <>
            <TouchableOpacity
              style={styles.filtersHeader}
              onPress={() => setFiltersVisible(!filtersVisible)}
            >
              <Text style={styles.filtersTitle}>
                {filtersVisible ? "Hide Filters ▲" : "Show Filters ▼"}
              </Text>
            </TouchableOpacity>

            {filtersVisible && (
              <View style={styles.filtersContainerMobile}>
                {/* Department */}
                <View style={styles.filterMobile}>
                  <Text style={styles.filterLabel}>Department</Text>
                  <Picker
                    selectedValue={deptFilter}
                    options={[
                      { label: "All Departments", value: "" },
                      ...departments.map((d) => ({
                        label: d.name,
                        value: d.id || d._id,
                      })),
                    ]}
                    onValueChange={setDeptFilter}
                  />
                </View>

                {/* Type */}
                <View style={styles.filterMobile}>
                  <Text style={styles.filterLabel}>Type</Text>
                  <Picker
                    selectedValue={typeFilter}
                    options={[
                      { label: "All Types", value: "" },
                      ...roomTypes.map((r) => ({ label: r, value: r })),
                    ]}
                    onValueChange={setTypeFilter}
                  />
                </View>

                {/* Resource */}
                <View style={styles.filterMobileLast}>
                  <Text style={styles.filterLabel}>Resource</Text>
                  <Picker
                    selectedValue={resourceFilter}
                    options={[
                      { label: "All Resources", value: "" },
                      ...availableRoomResources.map((r) => ({
                        label: r,
                        value: r,
                      })),
                    ]}
                    onValueChange={setResourceFilter}
                  />
                </View>
              </View>
            )}
          </>
        ) : (
          <View style={styles.filtersRow}>
            <View style={styles.filterDesktop}>
              <Text style={styles.filterLabel}>Department</Text>
              <Picker
                selectedValue={deptFilter}
                options={[
                  { label: "All Departments", value: "" },
                  ...departments.map((d) => ({
                    label: d.name,
                    value: d.id || d._id,
                  })),
                ]}
                onValueChange={setDeptFilter}
              />
            </View>
            <View style={styles.filterDesktop}>
              <Text style={styles.filterLabel}>Type</Text>
              <Picker
                selectedValue={typeFilter}
                options={[
                  { label: "All Types", value: "" },
                  ...roomTypes.map((r) => ({ label: r, value: r })),
                ]}
                onValueChange={setTypeFilter}
              />
            </View>
            <View style={styles.filterDesktop}>
              <Text style={styles.filterLabel}>Resource</Text>
              <Picker
                selectedValue={resourceFilter}
                options={[
                  { label: "All Resources", value: "" },
                  ...availableRoomResources.map((r) => ({
                    label: r,
                    value: r,
                  })),
                ]}
                onValueChange={setResourceFilter}
              />
            </View>
          </View>
        )}

        {(deptFilter || typeFilter || resourceFilter) && (
          <View style={styles.resetWrapper}>
            <TouchableOpacity style={styles.resetBtn} onPress={resetFilters}>
              <Text style={styles.resetText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Rooms List */}
        <Text style={[styles.label, { marginTop: 20 }]}>Rooms</Text>
        {filteredRooms.length === 0 ? (
          <Text style={{ marginTop: 10 }}>No rooms found.</Text>
        ) : (
          <FlatList
            key={numColumns} // 🔹 This is the fix: forces re-render on column change
            numColumns={numColumns}
            data={filteredRooms}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <View style={[styles.roomCard, { flex: 1 / numColumns }]}>
                <Text style={styles.roomTitle}>
                  {item.roomNumber} - {item.name}
                </Text>
                <Text>Type: {item.type}</Text>
                <Text>Capacity: {item.capacity}</Text>
                <Text>Resources: {item.resources.join(", ") || "-"}</Text>
                <TouchableOpacity
                  style={styles.viewBtn}
                  onPress={() =>
                    router.push(`${ROUTES.ADMIN_ROOM_LIST}/${item.id}`)
                  }
                >
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </ScrollView>
    </MainLayout>
  );
};

export default RoomsList;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginRight: 10,
  },
  addRoomBtn: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: "center",
  },
  addRoomText: { color: "#fff", fontWeight: "bold" },
  filtersHeader: { marginBottom: 10, paddingVertical: 8 },
  filtersTitle: { fontWeight: "bold", fontSize: 16, color: "#333" },
  filtersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    flexWrap: "wrap",
  },
  filterDesktop: {
    flex: 1,
    minWidth: 200,
    marginRight: 10,
    marginBottom: 10,
  },
  filtersContainerMobile: {
    flexDirection: "column",
    marginBottom: 10,
  },
  filterMobile: {
    width: "100%",
    marginBottom: 10,
  },
  filterMobileLast: {
    width: "100%",
    marginBottom: 0,
  },
  filterLabel: { fontWeight: "bold", marginBottom: 5, fontSize: 14 },
  picker: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  resetWrapper: { alignItems: "flex-end", marginBottom: 15 },
  resetBtn: {
    backgroundColor: "#E74C3C",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  resetText: { color: "#fff", fontWeight: "bold" },
  label: { fontWeight: "bold", fontSize: 16 },
  roomCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    marginHorizontal:5,
  },
  roomTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  viewBtn: {
    marginTop: 10,
    backgroundColor: "#4A90E2",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  viewBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});