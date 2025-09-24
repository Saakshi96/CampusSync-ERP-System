import MainLayout from "@components/Layouts/MainLayout";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { getAllSchemes } from "../../../Actions/Controllers/schemaController";
import { ROUTES } from "../../../Constants/routes";

const SchemeListScreen = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const fetchSchemes = async () => {
    setLoading(true);
    try {
      const res = await getAllSchemes({});
      setSchemes(res.data || []);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch schemes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchSchemes);
    return unsubscribe;
  }, [navigation]);

  const renderSchemeItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {/* Left: Scheme Info */}
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.info}>📘 Code: {item.code}</Text>
          <Text style={styles.info}>📅 Start Year: {item.startYear}</Text>
          <Text style={styles.info}>⏳ Duration: {item.durationYears} Years</Text>
          <Text
            style={[
              styles.status,
              item.status === "active" ? styles.active : styles.inactive,
            ]}
          >
            {item.status.toUpperCase()}
          </Text>
        </View>

        {/* Right: View/Edit Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() => router.push(`${ROUTES.ADMIN_SCHEME}/${item.id}`)}
          >
            <Text style={styles.buttonText}>View</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push(`${ROUTES.ADMIN_SCHEME}/${item.id}`)}
          >
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <MainLayout title="Schemes" loading={loading}>
      <View style={styles.container}>
        {/* Top Right Add Button */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headingText}>All Schemes</Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push(ROUTES.ADMIN_SCHEMES_NEW)}
          >
            <Text style={styles.addButtonText}> Add</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 30 }} />
        ) : schemes.length === 0 ? (
          <Text style={styles.emptyMessage}>No schemes found.</Text>
        ) : (
          <FlatList
            data={schemes}
            keyExtractor={(item) => item.id}
            renderItem={renderSchemeItem}
            contentContainerStyle={{ paddingVertical: 10 }}
          />
        )}
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingBottom: 20,
    backgroundColor: "#F2F2F2",
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 10,
  },
  headingText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  addButton: {
    backgroundColor: "#007BFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    elevation: 2,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  info: {
    fontSize: 14,
    marginVertical: 2,
    color: "#555",
  },
  status: {
    marginTop: 6,
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
    fontWeight: "bold",
    overflow: "hidden",
  },
  active: {
    backgroundColor: "#DFF6DD",
    color: "#2E7D32",
  },
  inactive: {
    backgroundColor: "#FFE0E0",
    color: "#C62828",
  },
  actionsContainer: {
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 12,
  },
  viewButton: {
    backgroundColor: "#4CAF50", // green
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 8,
    minWidth: 80,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#FF9800", // orange
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    minWidth: 80,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyMessage: {
    marginTop: 50,
    textAlign: "center",
    fontSize: 16,
    color: "#999",
  },
});

export default SchemeListScreen;
