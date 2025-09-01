import { Alert, Platform } from "react-native";

export const SystemAlert = (title, message, buttons = [{ text: "OK", onPress: () => {} }]) => {
  if (Platform.OS === "web") {
    // For web, just use the first button's onPress
    alert(`${title}\n${message}`);
    buttons[0].onPress();
  } else {
    Alert.alert(
      title,
      `\n${message}`,
      buttons.map(btn => ({
        text: btn.text,
        onPress: btn.onPress,
        style: btn.style || "default",
      })),
      { cancelable: false }
    );
  }
};
