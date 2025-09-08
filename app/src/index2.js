// app/src/index.js 
import { getServerAPI } from '@actions/Controllers/ConfigController';
import MainLayout from '@components/Layouts/MainLayout';
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSelector } from 'react-redux';

const Home = () => {
  const isUserVerified = useSelector((state)=> state.auth.isVerified)
  const [loading , setLoading] = useState(true)
  const [status, setStatus] = useState(null)
  useEffect(() => {
    const getServer = async () => {
      try {
        const res = await getServerAPI();
        console.log(res.data);
        setStatus(res.status)
        if (res.status ==200) {
          setName(res?.data?.service);
        }
      } catch (error) {
        console.error("Failed to get server API:", error);
        setName("College ERP System");
      }
      finally{
        setLoading(false)
      }
    }    
    if(isUserVerified)
      getServer();
  }, [isUserVerified]);

  const [name, setName] = useState("Loading...");

  return (
    <MainLayout title={"Home"} loading={loading}  status={status}>
      <View style={styles.container}>
        <View style={styles.main}>
          <Text style={styles.title}>{name}</Text>

          <View style={styles.navigationContainer}>
            <Link href="./src/screens/TeacherScreen" asChild>
              <Pressable >
                <Text style={styles.linkButtonText}>👨‍🏫 Teacher Portal</Text>
                <Text style={styles.linkButtonSubtext}>Start attendance sessions</Text>
              </Pressable>
            </Link>

            <Link href="./src/screens/StudentScreen" asChild>
              <Pressable >
                <Text style={styles.linkButtonText}>👨‍🎓 Student Portal</Text>
                <Text style={styles.linkButtonSubtext}>Mark your attendance</Text>
              </Pressable>
            </Link>

            <Link href="./src/auth/login" asChild>
              <Pressable >
                <Text style={styles.linkButtonText}>👨‍🎓 Student Portal</Text>
                <Text style={styles.linkButtonSubtext}>Mark your attendance</Text>
              </Pressable>
            </Link>
             <Link href="./src/dashboard" asChild>
              <Pressable >
                <Text style={styles.linkButtonText}>👨‍🎓 dashboard</Text>
                <Text style={styles.linkButtonSubtext}>Mark your attendance</Text>
              </Pressable>
            </Link>
          </View>

        </View>
      </View>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
    backgroundColor: '#f8f9fa',
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 400,
    marginHorizontal: "auto",
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: 'center',
    marginBottom: 10,
    color: '#343a40',
  },
  subtitle: {
    fontSize: 18,
    color: "#6c757d",
    textAlign: 'center',
    marginBottom: 40,
  },
  navigationContainer: {
    gap: 20,
    marginBottom: 40,
  },
  linkButton: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // elevation: 3,
  },
  teacherButton: {
    backgroundColor: '#28a745',
  },
  studentButton: {
    backgroundColor: '#007bff',
  },
  linkButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  linkButtonSubtext: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
  },
  infoContainer: {
    backgroundColor: '#e9ecef',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  infoText: {
    fontSize: 14,
    color: '#495057',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default Home;