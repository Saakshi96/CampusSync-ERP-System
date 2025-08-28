// app/Layouts/MainLayout.js
import { useEffect } from "react";
import { Platform } from "react-native";

const Layout = ({ children, title = "My App" }) => {
  useEffect(() => {
    if (Platform.OS === "web") {
      document.title = "CampusSync | " + title;
    }
  }, [title]);

  return <>{children}</>;
};

export default Layout;