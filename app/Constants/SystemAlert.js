import { Alert, Platform } from "react-native";

export const SystemAlert = (title, message) => {
  if (Platform.OS === "web") {
    alert(`${title}\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};


