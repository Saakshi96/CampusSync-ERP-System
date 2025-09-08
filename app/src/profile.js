// app/screens/ProfileScreen.js
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

const ProfileScreen = () => {
  const user = useSelector((state) => state.user);

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: user.profile }}
          style={styles.profileImage}
          onError={() => console.log("Profile image failed to load")}
        />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.role}>{user.role}</Text>
      </View>

      {/* Common Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <Detail label="Email" value={user.email} />
        <Detail label="Phone" value={user.phone || "Not Provided"} />
        <Detail label="College ID" value={user.id} />
      </View>

      {/* Academic / Professional Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>College Information</Text>
        <Detail label="Department" value={user.department || "Not Assigned"} />
        {user.role === "Student" && (
          <>
            <Detail label="Year" value={user.year || "Not Assigned"} />
            <Detail label="Semester" value={user.semester || "Not Assigned"} />
            <Detail label="Division" value={user.division || "Not Assigned"} />
          </>
        )}
        {user.role === "Teacher" && (
          <>
            <Detail label="Designation" value={user.designation || "Lecturer"} />
            <Detail label="Subject(s)" value={user.subjects?.join(", ") || "Not Assigned"} />
          </>
        )}
      </View>
    </ScrollView>
  );
};

const Detail = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  role: {
    fontSize: 16,
    color: "#666",
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: "#444",
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
  },
});

export default ProfileScreen;
