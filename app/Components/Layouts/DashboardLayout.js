// app/Components/Layouts/DashboardLayout.js
import Sidebar from "@components/DashboardComponants/SideBar";
import TopBar from "@components/DashboardComponants/TopBar";
import { getMenuItems } from "@constants/SideBarMenuItems";
import { useEffect, useState } from "react";
import {
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const ResponsiveDashboardLayout = ({ children, title }) => {
  const user = useSelector((state) => state.user.user);



  const [screenData, setScreenData] = useState(Dimensions.get("window"));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarAnimation] = useState(new Animated.Value(0));

  // Screen size breakpoints
  const isMobile = screenData.width < 768;

  useEffect(() => {
    const onChange = (result) => {
      setScreenData(result.window);
      if (result.window.width < 768) {
        setSidebarOpen(false);
        setSidebarCollapsed(false);
      }
    };

    const subscription = Dimensions.addEventListener("change", onChange);
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    Animated.timing(sidebarAnimation, {
      toValue: sidebarOpen ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [sidebarOpen]);

  const toggleSidebar = () => {
    if (isMobile) {
      setSidebarOpen(!sidebarOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const closeMobileSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const getMainContentMargin = () => {
    if (isMobile) {
      return 0;
    }
    return sidebarCollapsed ? 70 : 250;
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {isMobile && sidebarOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeMobileSidebar}
        />
      )}

      <Sidebar
        user={user}
        title={title}
        isMobile={isMobile}
        sidebarCollapsed={sidebarCollapsed}
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        closeMobileSidebar={closeMobileSidebar}
        menuItems={getMenuItems(user.role , user.designation)}
      />

      <View
        style={[styles.mainContent, { marginLeft: getMainContentMargin() }]}
      >
        <TopBar
          isMobile={isMobile}
          title={title}
          toggleSidebar={toggleSidebar}
        />

        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f8fafc",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 40,
  },
  mainContent: {
    flex: 1,
  },
});

export default ResponsiveDashboardLayout;
