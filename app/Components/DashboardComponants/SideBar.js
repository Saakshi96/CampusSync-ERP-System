import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const Sidebar = ({
  isMobile,
  sidebarCollapsed,
  sidebarOpen,
  closeMobileSidebar,
  menuItems,
  title,
  user,
}) => {
const routerNameRaw = useRoute().name;
const routerName = routerNameRaw.replace(/\/index$/, "");
  useEffect(() => {
    if (!menuItems) return;  
      
    const isValid = menuItems.some((item) => item.activeLinks.includes(routerName));    
  

    if (!isValid && routerName!='index' ) {
      router.push(menuItems[0].link); 
    }

    
  }, [menuItems, routerName]);

  const profileCreate = () => {
    if (!user.name) return;
    let initial = "";
    for (const word of user.name.split(" ")) {
      if (word.length > 0) {
        initial += word[0].toUpperCase();
      }
    }
    return initial;
  };

  const [sidebarAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(sidebarAnimation, {
      toValue: sidebarOpen ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [sidebarOpen]);

  const getSidebarWidth = () => {
    if (isMobile) {
      return 250;
    }
    return sidebarCollapsed ? 70 : 250;
  };

  const handleUrl = (url) => {
    closeMobileSidebar();    
    if (url) router.push(url);
  };

  const normalizeGoogleProfile = (url) => {
    if (!url) return null;
    if (url.includes("=s")) {
      return url.split("=")[0] + "=s256-c";
    }
    return url + "=s256-c";
  };

  return (
    <Animated.View
      style={[
        styles.sidebar,
        {
          width: getSidebarWidth(),
          transform: isMobile
            ? [
                {
                  translateX: sidebarAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-250, 0],
                  }),
                },
              ]
            : [],
        },
      ]}
    >
      {/* Sidebar Header */}
      <View style={styles.sidebarHeader}>
        {(!isMobile && !sidebarCollapsed) ||
        (isMobile && (sidebarOpen || !sidebarCollapsed)) ? (
          <View style={styles.headerContent}>
            <Text style={styles.logoText}>{title}</Text>
            {isMobile && (
              <TouchableOpacity
                onPress={closeMobileSidebar}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.collapsedLogo}>
            <Text style={styles.logoCollapsed}>{title[0]}</Text>
          </View>
        )}
      </View>

      {/* Menu Items */}
      {menuItems && (
        <ScrollView style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                item.activeLinks.includes(routerName) && styles.activeMenuItem,
                sidebarCollapsed && !isMobile && styles.collapsedMenuItem,
              ]}
              onPress={() => handleUrl(item.link)}
            >
              <Ionicons
                name={item.activeLinks.includes(routerName) ? item.activeIcon : item.icon}
                size={24}
                color={item.activeLinks.includes(routerName) ? "#3B82F6" : "#666"}
              />
              {((!isMobile && !sidebarCollapsed) || isMobile) && (
                <Text
                  style={[
                    styles.menuText,
                    item.activeLinks.includes(routerName)  && styles.activeMenuText,
                  ]}
                >
                  {item.label}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <View style={styles.sidebarFooter}>
        <TouchableOpacity
          style={[
            styles.profileSection,
            sidebarCollapsed && !isMobile && styles.collapsedProfile,
          ]}
        >
          <View style={styles.avatar}>
            {user?.profile && user.profile.trim() !== "" ? (
              <Image
                source={{ uri: user.profile }}
                style={styles.avatarImage}
                onError={(e) =>
                  console.log("Image load failed:", e.nativeEvent.error)
                }
              />
            ) : (
              <Text style={styles.avatarText}>{profileCreate()}</Text>
            )}
          </View>
          {((!isMobile && !sidebarCollapsed) || isMobile) && (
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user.name}</Text>
              <Text
                style={styles.profileEmail}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {user.email}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 50,
  },
  sidebarHeader: {
    height: 64,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  closeButton: {
    padding: 8,
  },
  collapsedLogo: {
    width: 32,
    height: 32,
    backgroundColor: "#3B82F6",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  logoCollapsed: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  menuContainer: {
    flex: 1,
    paddingTop: 16,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  activeMenuItem: {
    backgroundColor: "#eff6ff",
  },
  collapsedMenuItem: {
    justifyContent: "center",
    paddingHorizontal: 0,
  },
  menuText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#6b7280",
    fontWeight: "500",
  },
  activeMenuText: {
    color: "#3B82F6",
  },
  sidebarFooter: {
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    padding: 16,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  collapsedProfile: {
    justifyContent: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: "#3B82F6",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  profileInfo: {
    marginLeft: 12,
    flex: 1,
  },
  profileName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1f2937",
  },
  profileEmail: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default Sidebar;
