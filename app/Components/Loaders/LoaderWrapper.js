// LoaderWrapper.js
import { serverError } from "@constants/Alerts";
import { ROUTES } from "@constants/routes";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const LoaderWrapper = ({ loading, children, status }) => {
  useEffect(() => {    
    if (status == 404 || status ==403) {
      router.push(ROUTES.LOGIN);
    }
    if(status ==500)
    {
      serverError()
    }
  }, [status]);


  if(status ==500)
  {
    return(
      <View>
        <Text>Server Error</Text>
      </View>
    )
  }
  if (loading) {
    return (
      <View style={styles.loaderWrapper}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }




  return <>{children}</>;
};

const styles = StyleSheet.create({
  loaderWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(37, 37, 37, 0.6)", // #25252590
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
});

export default LoaderWrapper;
