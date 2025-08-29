import { Alert, Platform } from "react-native";

export const SystemAlert = (title, message, onOk = () => {}) => {
  if (Platform.OS === "web") {
    alert(`${title}\n${message}`);
    onOk(); 
  } else {
    // Mobile: Alert with an OK button
    Alert.alert(
      title,
      message,
      [
        {
          text: "OK",
          onPress: () => onOk(), // ✅ execute callback
        },
      ],
      { cancelable: false }
    );
  }
};
