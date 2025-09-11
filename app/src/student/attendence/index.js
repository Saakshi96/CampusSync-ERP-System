import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getMylectureAPI } from "../../../Actions/Controllers/verificationController";
import MainLayout from "../../../Components/Layouts/MainLayout";

const { width } = Dimensions.get("window");

const Attendence = () => {
  const [lectures, setLectures] = useState([]);

  useEffect(() => {
    const getLectures = async () => {
      try {
        const res = await getMylectureAPI('68be7eaaf85f5e7010fec8d5');
        if (res.success) {
          setLectures(res.data.data);
        } else {
          console.log("Failed to fetch lectures");
        }
      } catch (error) {
        console.log("Error fetching lectures:", error);
      }
    };
    getLectures();
  }, []);

  const startAttendance = (lectureId) => {
    router.push(`src/student/attendence/${lectureId}`)
  };

  return (
    <MainLayout title="Attendance">
      <ScrollView contentContainerStyle={styles.container}>
        {lectures.length === 0 ? (
          <Text style={styles.noDataText}>No lectures scheduled for today</Text>
        ) : (
          lectures.map((lecture) => (
            <View key={lecture._id} style={styles.lectureCard}>
              <Text style={styles.title}>{lecture.title}</Text>
              <Text style={styles.info}>
                Time: {new Date(lecture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
              <Text style={styles.info}>Location: {lecture.location}</Text>
              <Text style={styles.info}>
                Attendance Taken: {lecture.attendenceStatus=="completed" ? "✅ Yes" : "❌ No"}
              </Text>

              {lecture.attendenceStatus=="started" && (
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => startAttendance(lecture._id)}
                >
                  <Text style={styles.buttonText}>Mark Attendance</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  lectureCard: {
    width: width * 0.7,
    backgroundColor: "#ffffff",
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 4, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    marginBottom: 4,
    color: "#555",
  },
  noDataText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#777",
  },
  button: {
    marginTop: 12,
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Attendence;
