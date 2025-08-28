// app/Layouts/MainLayout.js
import { checkTokens } from "@actions/Controllers/TokenController";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Platform, View } from "react-native";

const MainLayout = ({ children, title = "My App" }) => {
  const [checking, setChecking] = useState(true); // 🚀 state to track token check

  useEffect(() => {
    const verifyTokens = async () => {
      const hasTokens = await checkTokens();
      if (!hasTokens) {
        router.replace("/src/auth/login"); // ✅ use replace instead of push
      } else {
        setChecking(false); // ✅ allow children to render
      }
    };

    verifyTokens();

    if (Platform.OS === "web") {
      document.title = "CampusSync | " + title;
    }
  }, [title]);

  if (checking) {
    // 🚀 While checking token, show nothing (or loader if you want)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return <>{children}</>;
};

export default MainLayout;
