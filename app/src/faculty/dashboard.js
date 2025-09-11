import { useState } from "react";
import { Text, View } from "react-native";
import DeviceInfo from "react-native-device-info";
// import io from "socket.io-client";
import MainLayout from "../../Components/Layouts/MainLayout";

const Dashboard = () => {
  const uniqueId = DeviceInfo.getUniqueId();
  const [message, setMessage] = useState("");
  // const socketRef = useRef(null);

  // useEffect(() => {
  //   // Create socket connection once
  //   socketRef.current = io("http://192.168.0.109:3001", {
  //     transports: ["websocket"],
  //   });

  //   // Listen for events
  //   socketRef.current.on("welcome", (msg) => {
  //     console.log("Server says:", msg);
  //     setMessage(msg);
  //   });

  //   // Cleanup on unmount
  //   return () => {
  //     socketRef.current.disconnect();
  //   };
  // }, []);

  return (
    <MainLayout loading={false} title="Dashboard">
      <View>
        <Text>dashboard {uniqueId}</Text>
        <Text>Server message: {message}</Text>
      </View>
    </MainLayout>
  );
};

export default Dashboard;
