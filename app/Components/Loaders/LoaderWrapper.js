// LoaderWrapper.js
import { serverError } from "@constants/Alerts";
import { ROUTES } from "@constants/routes";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const LoaderWrapper = ({ loading, children, status }) => {
  useEffect(() => {    
    if (status === 404 || status === 403) {
      router.push(ROUTES.LOGIN);
    }
    if (status === 500) {
      serverError();
    }
  }, [status]);

  return (
    <View style={{ flex: 1 }}>
      {/* Always render children */}
      {children}

      {/* Overlay for server error */}
      {status === 500 && (
        <View style={styles.errorWrapper}>
          <Text style={styles.errorText}>Server Error</Text>
        </View>
      )}

      {/* Overlay for loading */}
      {loading && (
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  loaderWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(37, 37, 37, 0.6)", 
    display:"flex",
    justifyContent:"center",
    alignItems: "center",
    zIndex: 999,
  },
  errorWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255, 0, 0, 0.7)", // red overlay
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default LoaderWrapper;
