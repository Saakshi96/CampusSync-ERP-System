import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    Animated,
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
    title
}) => {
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
    return 250; // always full width in mobile, animation handles show/hide
  }
  return sidebarCollapsed ? 70 : 250;
};

const handleUrl=(url)=>{
    closeMobileSidebar() 

    if(url)
        router.replace(url)

}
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
                {(!isMobile && !sidebarCollapsed) || (isMobile && (sidebarOpen || !sidebarCollapsed)) ? (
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
            <ScrollView style={styles.menuContainer}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            styles.menuItem,
                            item.active && styles.activeMenuItem,
                            sidebarCollapsed && !isMobile && styles.collapsedMenuItem,
                        ]}
                        onPress={()=> handleUrl(item.link)}
                    >
                        <Ionicons
                            name={item.active ? item.activeIcon : item.icon}
                            size={24}
                            color={item.active ? "#3B82F6" : "#666"}
                        />
                        {((!isMobile && !sidebarCollapsed) || isMobile) && (
                            <Text
                                style={[styles.menuText, item.active && styles.activeMenuText]}
                            >
                                {item.label}
                            </Text>
                        )}
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.sidebarFooter}>
                <TouchableOpacity
                    style={[
                        styles.profileSection,
                        sidebarCollapsed && !isMobile && styles.collapsedProfile,
                    ]}
                >
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>JD</Text>
                    </View>
                    {((!isMobile && !sidebarCollapsed) || isMobile) && (
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>John Doe</Text>
                            <Text style={styles.profileEmail}>john@example.com</Text>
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
