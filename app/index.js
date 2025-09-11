import { StyleSheet } from "react-native";
import Home from './src/index2';

export default function WelcomeScreen() {
  return (
    // <MainLayout title='Home'>
    //   <View style={styles.container}>
    //     {/* Welcome Text */}
    //     <Text style={styles.title}>Welcome to CampusSync ERP</Text>

    //     <Text style={styles.subtitle}>
    //       CampusSync ERP is a unified platform for managing academics, 
    //       attendance, timetable, and communication between Students, 
    //       Teachers, and Admins.
    //     </Text>




    //   </View>
    // </MainLayout>
    <Home/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "white",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  instructions: {
    fontSize: 14,
    color: "#444",
    textAlign: "left",
    marginBottom: 40,
    lineHeight: 22,
  },
  buttonGroup: {
    width: "100%",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#3b5998",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
